import Lead from '../models/Lead.js';
import { generateFollowUpContent } from '../services/geminiService.js';
import { createActivity } from './activityController.js';

// @desc    Generate AI follow-up message for a lead
// @route   POST /api/ai/followup
// @access  Private
export const generateFollowUp = async (req, res) => {
  try {
    const { leadId } = req.body;

    // Validation - check input parameters
    if (!leadId) {
      return res.status(400).json({
        success: false,
        message: 'Lead ID is required in request body.',
      });
    }

    // Retrieve lead information from database
    const lead = await Lead.findById(leadId);
    if (!lead) {
      return res.status(404).json({
        success: false,
        message: 'Lead not found.',
      });
    }

    // Call Gemini API to generate follow-up messages
    const generatedMessages = await generateFollowUpContent({
      name: lead.name,
      company: lead.company,
      source: lead.source,
      status: lead.status,
      notes: lead.notes,
    });

    // Log Activity
    await createActivity(lead._id, req.user._id, 'AI Follow-up Generated', `AI follow-up generated for '${lead.name}'.`);

    return res.json({
      success: true,
      data: {
        email: generatedMessages.email,
        whatsapp: generatedMessages.whatsapp,
      },
    });
  } catch (error) {
    console.error('generateFollowUp Controller Error:', error.message);

    // Mongoose cast ID shape errors
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid lead ID format.',
      });
    }

    // Return friendly API errors
    return res.status(500).json({
      success: false,
      message: error.message || 'Failed to generate AI follow-up messages.',
    });
  }
};
