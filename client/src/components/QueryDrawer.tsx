import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

interface QueryDrawerProps {
  open: boolean;
  onClose: () => void;
}

export const QueryDrawer = ({ open, onClose }: QueryDrawerProps) => {
  const { register, handleSubmit, reset } = useForm();
  const { toast } = useToast();

  const onSubmit = (data: any) => {
    console.log(data);
    toast({
      title: "Request Sent",
      description: "Our team will get back to you shortly.",
    });
    reset();
    setTimeout(onClose, 1000);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="fixed inset-y-0 left-0 w-full md:w-[450px] bg-white shadow-2xl z-[101] p-8 overflow-y-auto"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
          >
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-display text-[#0B2C4D]">Start a Project</h2>
                <p className="text-sm text-gray-500 mt-1">Tell us about your requirements</p>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-6 h-6 text-[#0B2C4D]" />
              </button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" {...register('name')} placeholder="Your Name" className="bg-gray-50 border-gray-200" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" {...register('email')} placeholder="john@example.com" className="bg-gray-50 border-gray-200" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" {...register('phone')} placeholder="+1 (555) 000-0000" className="bg-gray-50 border-gray-200" />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Project Type</Label>
                <Select onValueChange={(val) => console.log(val)}>
                  <SelectTrigger className="bg-gray-50 border-gray-200">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="residential">Residential</SelectItem>
                    <SelectItem value="commercial">Commercial</SelectItem>
                    <SelectItem value="hospitality">Hospitality</SelectItem>
                    <SelectItem value="outdoor">Outdoor</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Tile Category</Label>
                <Select>
                  <SelectTrigger className="bg-gray-50 border-gray-200">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="floor">Floor Tiles</SelectItem>
                    <SelectItem value="wall">Wall Tiles</SelectItem>
                    <SelectItem value="outdoor">Outdoor</SelectItem>
                    <SelectItem value="3d">3D Textured</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="budget">Budget Range</Label>
                <Input id="budget" {...register('budget')} placeholder="e.g. $5k - $10k" className="bg-gray-50 border-gray-200" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea 
                  id="message" 
                  {...register('message')} 
                  placeholder="Describe your requirement..." 
                  className="bg-gray-50 border-gray-200 min-h-[120px]" 
                />
              </div>

              <Button type="submit" className="w-full bg-[#0B2C4D] hover:bg-[#1a4c7e] text-white py-6 text-lg font-display tracking-wide">
                Submit Request
              </Button>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
