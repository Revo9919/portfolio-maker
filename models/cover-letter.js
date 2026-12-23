import mongoose from 'mongoose';
const { Schema } = mongoose;

const CoverLetterSchema = new Schema({
  title: {
    type: String,
    required: [true, 'Please provide a title for this cover letter'],
    maxlength: [100, 'Title cannot be more than 100 characters']
  },
  fullName: {
    type: String,
    required: [true, 'Please provide your full name']
  },
  email: {
    type: String,
    required: [true, 'Please provide an email address']
  },
  phone: String,
  address: String,
  recipientName: String,
  recipientTitle: String,
  company: String,
  jobTitle: String,
  introduction: {
    type: String,
    required: [true, 'Please provide an introduction section']
  },
  body: {
    type: String,
    required: [true, 'Please provide the body content for your cover letter']
  },
  conclusion: {
    type: String,
    required: [true, 'Please provide a conclusion section']
  },
  signature: {
    type: String,
    default: 'Sincerely,'
  },
  userId: {
    type: String,
    required: [true, 'User ID is required']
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
CoverLetterSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Prevent model compilation error in development due to hot reloading
const CoverLetter = mongoose.models.CoverLetter || mongoose.model('CoverLetter', CoverLetterSchema);

export default CoverLetter;