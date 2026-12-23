import mongoose from 'mongoose';
const { Schema } = mongoose;

const NetworkingEmailSchema = new Schema({
  title: {
    type: String,
    required: [true, 'Please provide a title for this networking email'],
    maxlength: [100, 'Title cannot be more than 100 characters']
  },
  senderName: {
    type: String,
    required: [true, 'Please provide your full name']
  },
  recipientName: {
    type: String,
    required: [true, 'Please provide recipient name']
  },
  recipientEmail: {
    type: String,
    required: [true, 'Please provide recipient email']
  },
  recipientCompany: String,
  recipientPosition: String,
  purpose: {
    type: String,
    required: [true, 'Please select the purpose of this email'],
    enum: ['job_inquiry', 'informational_interview', 'follow_up', 'introduction', 'reconnection', 'referral', 'other']
  },
  additionalDetails: String,
  subject: {
    type: String,
    required: [true, 'Please provide an email subject']
  },
  generatedContent: {
    type: String,
    required: [true, 'Email content is required']
  },
  userEmail: {
    type: String,
    required: [true, 'User email is required']
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the timestamp when document is updated
NetworkingEmailSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Prevent model compilation error in development due to hot reloading
const NetworkingEmail = mongoose.models.NetworkingEmail || mongoose.model('NetworkingEmail', NetworkingEmailSchema);

export default NetworkingEmail;