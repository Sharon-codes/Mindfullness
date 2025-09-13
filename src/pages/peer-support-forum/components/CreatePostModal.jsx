import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const CreatePostModal = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    topic: '',
    tags: '',
    isAnonymous: true
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const topicOptions = [
    { value: 'academic-stress', label: 'Academic Stress' },
    { value: 'relationships', label: 'Relationships' },
    { value: 'anxiety', label: 'Anxiety & Worry' },
    { value: 'depression', label: 'Feeling Down' },
    { value: 'sleep', label: 'Sleep Issues' },
    { value: 'social', label: 'Social Concerns' },
    { value: 'family', label: 'Family Issues' },
    { value: 'career', label: 'Career Stress' },
    { value: 'general', label: 'General Wellness' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.title?.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData?.title?.length < 10) {
      newErrors.title = 'Title must be at least 10 characters';
    }

    if (!formData?.content?.trim()) {
      newErrors.content = 'Content is required';
    } else if (formData?.content?.length < 20) {
      newErrors.content = 'Content must be at least 20 characters';
    }

    if (!formData?.topic) {
      newErrors.topic = 'Please select a topic';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const postData = {
        ...formData,
        tags: formData?.tags?.split(',')?.map(tag => tag?.trim())?.filter(tag => tag),
        createdAt: new Date()?.toISOString()
      };
      
      await onSubmit(postData);
      
      // Reset form
      setFormData({
        title: '',
        content: '',
        topic: '',
        tags: '',
        isAnonymous: true
      });
      onClose();
    } catch (error) {
      console.error('Error creating post:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!isSubmitting) {
      setFormData({
        title: '',
        content: '',
        topic: '',
        tags: '',
        isAnonymous: true
      });
      setErrors({});
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-modal bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-card rounded-gentle max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-card border-b border-border p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-gentle">
                <Icon name="Plus" size={20} color="var(--color-primary)" />
              </div>
              <div>
                <h2 className="font-heading font-semibold text-xl text-foreground">
                  Start New Discussion
                </h2>
                <p className="text-sm text-muted-foreground font-caption">
                  Share your thoughts and connect with peers
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleClose}
              disabled={isSubmitting}
              iconName="X"
              iconSize={20}
            />
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Anonymous Notice */}
          <div className="conversation-card bg-muted/50">
            <div className="flex items-start space-x-3">
              <Icon name="Shield" size={18} color="var(--color-success)" />
              <div>
                <h3 className="font-medium text-foreground mb-1">
                  Anonymous & Safe
                </h3>
                <p className="text-sm text-muted-foreground font-caption">
                  Your identity remains completely anonymous. Only trained moderators 
                  can see basic metadata for safety purposes.
                </p>
              </div>
            </div>
          </div>

          {/* Topic Selection */}
          <Select
            label="Discussion Topic"
            description="Choose the most relevant category for your discussion"
            options={topicOptions}
            value={formData?.topic}
            onChange={(value) => handleInputChange('topic', value)}
            error={errors?.topic}
            required
            placeholder="Select a topic..."
          />

          {/* Title */}
          <Input
            label="Discussion Title"
            description="Write a clear, descriptive title (10-100 characters)"
            type="text"
            placeholder="e.g., Struggling with exam anxiety and need advice..."
            value={formData?.title}
            onChange={(e) => handleInputChange('title', e?.target?.value)}
            error={errors?.title}
            required
            maxLength={100}
          />

          {/* Content */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-foreground">
              Your Message <span className="text-error">*</span>
            </label>
            <p className="text-xs text-muted-foreground font-caption">
              Share your thoughts, experiences, or questions. Be respectful and supportive.
            </p>
            <textarea
              placeholder="Share what's on your mind. Remember, this is a safe space for peer support..."
              value={formData?.content}
              onChange={(e) => handleInputChange('content', e?.target?.value)}
              rows={6}
              maxLength={2000}
              className="w-full px-3 py-2 border border-border rounded-soft bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
            />
            {errors?.content && (
              <p className="text-sm text-error">{errors?.content}</p>
            )}
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Minimum 20 characters</span>
              <span>{formData?.content?.length}/2000</span>
            </div>
          </div>

          {/* Tags */}
          <Input
            label="Tags (Optional)"
            description="Add relevant tags separated by commas (e.g., finals, stress, support)"
            type="text"
            placeholder="anxiety, college, support, advice"
            value={formData?.tags}
            onChange={(e) => handleInputChange('tags', e?.target?.value)}
          />

          {/* Guidelines Reminder */}
          <div className="conversation-card border-l-4 border-l-primary">
            <div className="flex items-start space-x-3">
              <Icon name="Info" size={16} color="var(--color-primary)" />
              <div>
                <h4 className="font-medium text-sm text-foreground mb-1">
                  Community Guidelines Reminder
                </h4>
                <ul className="text-xs text-muted-foreground space-y-1 font-caption">
                  <li>• Be kind, respectful, and supportive</li>
                  <li>• Don't share personal identifying information</li>
                  <li>• Avoid giving medical advice - share experiences instead</li>
                  <li>• If someone is in crisis, encourage professional help</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-border">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={isSubmitting}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="default"
              loading={isSubmitting}
              disabled={isSubmitting}
              className="flex-1"
              iconName="Send"
              iconPosition="left"
              iconSize={16}
            >
              {isSubmitting ? 'Posting...' : 'Post Discussion'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatePostModal;