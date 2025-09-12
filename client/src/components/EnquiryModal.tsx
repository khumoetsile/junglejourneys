import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface EnquiryFormData {
  fullName: string;
  email: string;
  phone: string;
  groupSize: string;
  preferredDates: string;
  interests: string[];
  destinations: string[];
  specialNotes: string;
  sendGuide: boolean;
  consent: boolean;
}

export default function EnquiryModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState<EnquiryFormData>({
    fullName: '',
    email: '',
    phone: '',
    groupSize: '',
    preferredDates: '',
    interests: [],
    destinations: [],
    specialNotes: '',
    sendGuide: false,
    consent: false,
  });

  const { toast } = useToast();

  const enquiryMutation = useMutation({
    mutationFn: async (data: EnquiryFormData) => {
      const response = await apiRequest('POST', '/api/enquiries', data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Enquiry Submitted",
        description: "Thank you for your enquiry! We will contact you within 24 hours.",
      });
      setIsOpen(false);
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        groupSize: '',
        preferredDates: '',
        interests: [],
        destinations: [],
        specialNotes: '',
        sendGuide: false,
        consent: false,
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to submit enquiry. Please try again or contact us directly.",
        variant: "destructive",
      });
    },
  });

  useEffect(() => {
    const handleOpenModal = () => {
      setIsOpen(true);
    };

    window.addEventListener('openEnquiryModal', handleOpenModal);
    return () => window.removeEventListener('openEnquiryModal', handleOpenModal);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.consent) {
      toast({
        title: "Consent Required",
        description: "Please consent to being contacted about your safari enquiry.",
        variant: "destructive",
      });
      return;
    }

    enquiryMutation.mutate(formData);
  };

  const handleInterestChange = (interest: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      interests: checked 
        ? [...prev.interests, interest]
        : prev.interests.filter(i => i !== interest)
    }));
  };

  const handleDestinationChange = (destination: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      destinations: checked 
        ? [...prev.destinations, destination]
        : prev.destinations.filter(d => d !== destination)
    }));
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" data-testid="enquiry-modal">
        <DialogHeader>
          <DialogTitle className="text-2xl font-serif">Plan Your Safari</DialogTitle>
          <DialogDescription>
            Tell us about your dream safari and we'll create the perfect adventure for you.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6" data-testid="enquiry-form">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="fullName">Full Name *</Label>
              <Input
                id="fullName"
                value={formData.fullName}
                onChange={(e) => setFormData(prev => ({ ...prev, fullName: e.target.value }))}
                required
                data-testid="input-fullname"
              />
            </div>
            <div>
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                required
                data-testid="input-email"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="phone">Phone/WhatsApp</Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                data-testid="input-phone"
              />
            </div>
            <div>
              <Label htmlFor="groupSize">Group Size</Label>
              <Select value={formData.groupSize} onValueChange={(value) => setFormData(prev => ({ ...prev, groupSize: value }))}>
                <SelectTrigger data-testid="select-groupsize">
                  <SelectValue placeholder="Select group size" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1-2">1-2 people</SelectItem>
                  <SelectItem value="3-4">3-4 people</SelectItem>
                  <SelectItem value="5-8">5-8 people</SelectItem>
                  <SelectItem value="9+">9+ people</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label htmlFor="preferredDates">Preferred Dates</Label>
            <Input
              id="preferredDates"
              placeholder="e.g., June 2024 or flexible"
              value={formData.preferredDates}
              onChange={(e) => setFormData(prev => ({ ...prev, preferredDates: e.target.value }))}
              data-testid="input-dates"
            />
          </div>

          <div>
            <Label>Safari Interest</Label>
            <div className="grid md:grid-cols-2 gap-3 mt-2">
              {[
                { value: 'budget', label: 'Budget Safari' },
                { value: 'custom', label: 'Custom Safari' },
                { value: 'day-trips', label: 'Day Trips' },
                { value: 'corporate', label: 'Corporate Group' },
              ].map(({ value, label }) => (
                <div key={value} className="flex items-center space-x-2">
                  <Checkbox
                    id={`interest-${value}`}
                    checked={formData.interests.includes(value)}
                    onCheckedChange={(checked) => handleInterestChange(value, !!checked)}
                    data-testid={`checkbox-interest-${value}`}
                  />
                  <Label htmlFor={`interest-${value}`} className="text-sm">{label}</Label>
                </div>
              ))}
            </div>
          </div>

          <div>
            <Label>Destinations of Interest</Label>
            <div className="grid md:grid-cols-2 gap-3 mt-2">
              {[
                { value: 'okavango', label: 'Okavango Delta' },
                { value: 'chobe', label: 'Chobe National Park' },
                { value: 'moremi', label: 'Moremi Game Reserve' },
                { value: 'khwai', label: 'Khwai Concession' },
              ].map(({ value, label }) => (
                <div key={value} className="flex items-center space-x-2">
                  <Checkbox
                    id={`destination-${value}`}
                    checked={formData.destinations.includes(value)}
                    onCheckedChange={(checked) => handleDestinationChange(value, !!checked)}
                    data-testid={`checkbox-destination-${value}`}
                  />
                  <Label htmlFor={`destination-${value}`} className="text-sm">{label}</Label>
                </div>
              ))}
            </div>
          </div>

          <div>
            <Label htmlFor="specialNotes">Special Notes</Label>
            <Textarea
              id="specialNotes"
              placeholder="Dietary requirements, special occasions, accessibility needs, etc."
              value={formData.specialNotes}
              onChange={(e) => setFormData(prev => ({ ...prev, specialNotes: e.target.value }))}
              data-testid="textarea-notes"
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-start space-x-2">
              <Checkbox
                id="sendGuide"
                checked={formData.sendGuide}
                onCheckedChange={(checked) => setFormData(prev => ({ ...prev, sendGuide: !!checked }))}
                data-testid="checkbox-guide"
              />
              <Label htmlFor="sendGuide" className="text-sm">Send me the preparation guide PDF</Label>
            </div>
            <div className="flex items-start space-x-2">
              <Checkbox
                id="consent"
                checked={formData.consent}
                onCheckedChange={(checked) => setFormData(prev => ({ ...prev, consent: !!checked }))}
                data-testid="checkbox-consent"
              />
              <Label htmlFor="consent" className="text-sm">I consent to being contacted about my safari enquiry *</Label>
            </div>
          </div>

          <div className="flex gap-4">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => setIsOpen(false)}
              data-testid="button-cancel"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-primary hover:bg-primary/90"
              disabled={enquiryMutation.isPending}
              data-testid="button-submit"
            >
              {enquiryMutation.isPending ? 'Sending...' : 'Send Enquiry'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
