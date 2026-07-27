import Lead from '../models/Lead.js';
import { createActivity } from './activityController.js';

// @desc    Create a new lead
// @route   POST /api/leads
// @access  Private
export const createLead = async (req, res) => {
  try {
    const { name, company, email, phone, source, status, notes, followUpDate } = req.body;

    // Check for required fields
    if (!name || !company || !email || !phone || !source) {
      return res.status(400).json({
        success: false,
        message: 'Name, company, email, phone, and source are required fields.',
      });
    }

    // Check if email is already in use by another lead
    const emailExists = await Lead.findOne({ email });
    if (emailExists) {
      return res.status(400).json({
        success: false,
        message: 'A lead with this email address already exists.',
      });
    }

    // Create lead and associate with the currently logged-in user
    const lead = await Lead.create({
      name,
      company,
      email,
      phone,
      source,
      status: status || 'New',
      notes,
      followUpDate,
      createdBy: req.user._id,
    });

    // Log Activity
    await createActivity(lead._id, req.user._id, 'Lead Created', `Lead '${lead.name}' was created.`);

    return res.status(201).json({
      success: true,
      message: 'Lead created successfully.',
      data: lead,
    });
  } catch (error) {
    console.error('Create Lead Error:', error.message);
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((val) => val.message);
      return res.status(400).json({
        success: false,
        message: messages[0] || 'Validation error occurred',
      });
    }
    return res.status(500).json({
      success: false,
      message: 'Server error while creating lead',
    });
  }
};

// @desc    Get all leads with search, filter, and pagination
// @route   GET /api/leads
// @access  Private
export const getAllLeads = async (req, res) => {
  try {
    const queryObj = {};

    // 1. Search filter: Matches Name, Company, or Email
    if (req.query.search) {
      const searchRegex = new RegExp(req.query.search, 'i'); // Case-insensitive matching
      queryObj.$or = [
        { name: searchRegex },
        { company: searchRegex },
        { email: searchRegex },
      ];
    }

    // 2. Status filter: Matches exact status (excluding 'All')
    if (req.query.status && req.query.status !== 'All') {
      queryObj.status = req.query.status;
    }

    // 3. Pagination Configuration
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const skip = (page - 1) * limit;

    // Get total matching record count for paging math
    const totalRecords = await Lead.countDocuments(queryObj);
    const totalPages = Math.ceil(totalRecords / limit) || 1;

    // Fetch paginated leads sorted by newest first
    const leads = await Lead.find(queryObj)
      .populate('createdBy', 'fullName email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    return res.json({
      success: true,
      currentPage: page,
      totalPages,
      totalRecords,
      data: leads,
    });
  } catch (error) {
    console.error('Get Leads Error:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Server error while retrieving leads',
    });
  }
};

// @desc    Get a single lead by ID
// @route   GET /api/leads/:id
// @access  Private
export const getLeadById = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id).populate('createdBy', 'fullName email');

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: 'Lead not found.',
      });
    }

    return res.json({
      success: true,
      data: lead,
    });
  } catch (error) {
    console.error('Get Lead By ID Error:', error.message);
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid lead ID format.',
      });
    }
    return res.status(500).json({
      success: false,
      message: 'Server error while retrieving lead details',
    });
  }
};

// @desc    Update a lead
// @route   PUT /api/leads/:id
// @access  Private
export const updateLead = async (req, res) => {
  try {
    const { name, company, email, phone, source, status, notes, followUpDate } = req.body;

    // Check if lead exists
    let lead = await Lead.findById(req.params.id);
    if (!lead) {
      return res.status(404).json({
        success: false,
        message: 'Lead not found.',
      });
    }

    const oldStatus = lead.status;

    // Validate email uniqueness if changing email
    if (email && email !== lead.email) {
      const emailExists = await Lead.findOne({ email });
      if (emailExists) {
        return res.status(400).json({
          success: false,
          message: 'A lead with this email address already exists.',
        });
      }
    }

    // Update fields
    lead = await Lead.findByIdAndUpdate(
      req.params.id,
      {
        name,
        company,
        email,
        phone,
        source,
        status,
        notes,
        followUpDate,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    // Log Activity
    if (lead.status !== oldStatus) {
      await createActivity(lead._id, req.user._id, 'Lead Status Changed', `Lead '${lead.name}' status changed to '${lead.status}'.`);
    } else {
      await createActivity(lead._id, req.user._id, 'Lead Updated', `Lead '${lead.name}' was updated.`);
    }

    return res.json({
      success: true,
      message: 'Lead updated successfully.',
      data: lead,
    });
  } catch (error) {
    console.error('Update Lead Error:', error.message);
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((val) => val.message);
      return res.status(400).json({
        success: false,
        message: messages[0] || 'Validation error occurred',
      });
    }
    return res.status(500).json({
      success: false,
      message: 'Server error while updating lead',
    });
  }
};

// @desc    Delete a lead
// @route   DELETE /api/leads/:id
// @access  Private
export const deleteLead = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: 'Lead not found.',
      });
    }

    // Log Activity before deletion
    await createActivity(lead._id, req.user._id, 'Lead Deleted', `Lead '${lead.name}' was deleted.`);

    await Lead.findByIdAndDelete(req.params.id);

    return res.json({
      success: true,
      message: 'Lead deleted successfully.',
    });
  } catch (error) {
    console.error('Delete Lead Error:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Server error while deleting lead',
    });
  }
};

// @desc    Get 5 most recent leads
// @route   GET /api/leads/recent
// @access  Private
export const getRecentLeads = async (req, res) => {
  try {
    const leads = await Lead.find()
      .sort({ createdAt: -1 })
      .limit(5);

    return res.json({
      success: true,
      data: leads,
    });
  } catch (error) {
    console.error('Error fetching recent leads:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch recent leads',
    });
  }
};

