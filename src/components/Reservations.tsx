import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'framer-motion';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';

const formSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().min(10, 'Valid phone number required'),
  email: z.string().email('Invalid email address'),
  guests: z.string({ required_error: 'Please select number of guests' }),
  date: z.string({ required_error: 'Please select a date' }),
  time: z.string({ required_error: 'Please select a time' }),
  requests: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export function Reservations() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
      requests: '',
    },
  });

  const onSubmit = (_data: FormValues) => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Reservation request sent!",
        description: "We will confirm within 24 hours.",
        variant: "default",
        className: "bg-white border border-[#C8102E] text-gray-900 shadow-md",
      });
      form.reset();
    }, 1500);
  };

  const timeSlots = [
    "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM",
    "5:00 PM", "6:00 PM", "7:00 PM", "8:00 PM", "9:00 PM", "10:00 PM", "11:00 PM",
  ];

  const guestOptions = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10+"];

  return (
    <section id="reservations" className="py-16 md:py-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-serif text-gray-900 mb-4">Reserve Your Table</h2>
            <div className="w-16 h-1 bg-[#C8102E] mx-auto rounded-full"></div>
          </motion.div>
        </div>

        <motion.div
          className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-3xl border border-gray-200 shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="fullName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-700 font-semibold">Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="John Doe" {...field} className="bg-gray-50 border-gray-200 focus:border-[#C8102E] text-gray-900 rounded-xl px-4" />
                      </FormControl>
                      <FormMessage className="text-[#C8102E]" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-700 font-semibold">Phone Number</FormLabel>
                      <FormControl>
                        <Input placeholder="+1 (555) 000-0000" {...field} className="bg-gray-50 border-gray-200 focus:border-[#C8102E] text-gray-900 rounded-xl px-4" />
                      </FormControl>
                      <FormMessage className="text-[#C8102E]" />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-gray-700 font-semibold">Email Address</FormLabel>
                    <FormControl>
                      <Input placeholder="you@example.com" type="email" {...field} className="bg-gray-50 border-gray-200 focus:border-[#C8102E] text-gray-900 rounded-xl px-4" />
                    </FormControl>
                    <FormMessage className="text-[#C8102E]" />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <FormField
                  control={form.control}
                  name="guests"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-700 font-semibold">Guests</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-gray-50 border-gray-200 text-gray-900 rounded-xl px-4">
                            <SelectValue placeholder="Select guests" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="bg-white border-gray-200 text-gray-900">
                          {guestOptions.map((g) => (
                            <SelectItem key={g} value={g}>{g} {g === "1" ? "Guest" : "Guests"}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage className="text-[#C8102E]" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="date"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-700 font-semibold">Date</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} className="bg-gray-50 border-gray-200 focus:border-[#C8102E] text-gray-900 rounded-xl px-4" />
                      </FormControl>
                      <FormMessage className="text-[#C8102E]" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="time"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-700 font-semibold">Time</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-gray-50 border-gray-200 text-gray-900 rounded-xl px-4">
                            <SelectValue placeholder="Select time" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="bg-white border-gray-200 text-gray-900 max-h-60">
                          {timeSlots.map((time) => (
                            <SelectItem key={time} value={time}>{time}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage className="text-[#C8102E]" />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="requests"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-gray-700 font-semibold">Special Requests (Optional)</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Anniversary, dietary restrictions, preferred seating..."
                        className="bg-gray-50 border-gray-200 focus:border-[#C8102E] text-gray-900 min-h-[100px] rounded-xl p-4 resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-[#C8102E]" />
                  </FormItem>
                )}
              />

              <Button
                type="submit"
                className="w-full bg-[#C8102E] hover:bg-[#a00c24] text-white py-6 text-lg rounded-full font-semibold uppercase tracking-wide transition-all mt-4"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Processing...' : 'Request Reservation'}
              </Button>
            </form>
          </Form>
        </motion.div>
      </div>
    </section>
  );
}
