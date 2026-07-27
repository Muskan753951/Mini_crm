import mongoose from 'mongoose';

const leadSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Lead name is required'],
      trim: true,
    },
    company: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      unique: true,
      trim: true,
      lowercase: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        'Please provide a valid email address',
      ],
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      match: [
        /^\+?[1-9]\d{1,14}$|^[0-9]{10,12}$/,
        'Please provide a valid phone number (10 to 15 digits)',
      ],
    },
    source: {
      type: String,
      required: [true, 'Lead source is required'],
      trim: true,
    },
    status: {
      type: String,
      required: [true, 'Lead status is required'],
      enum: {
        values: ['New', 'Contacted', 'Qualified', 'Closed'],
        message: 'Status must be: New, Contacted, Qualified, or Closed',
      },
      default: 'New',
    },
    notes: {
      type: String,
      trim: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User reference is required'],
    },
    followUpDate: {
      type: Date,
    },
  },
  {
    timestamps: true, // Automatically manages createdAt and updatedAt
  }
);

// Virtual for createdDate to match specific assignment specs if needed
leadSchema.virtual('createdDate').get(function () {
  return this.createdAt;
});

const Lead = mongoose.model('Lead', leadSchema);

export default Lead;
