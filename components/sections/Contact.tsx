'use client';

import { useState } from 'react';
import { Mail, MapPin, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/lib/supabase';
import SectionWrapper from '@/components/SectionWrapper';

const Contact = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus('idle');

    try {
      const { error } = await supabase.from('contact_messages').insert([
        {
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
      ]);

      if (error) throw error;

      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      console.error('Error submitting form:', error);
      setStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const contactInfo = [
    {
      icon: Mail,
      label: t.contact.info.email,
      value: 'salwahafizhahyus@email.com',
    },
    {
      icon: MapPin,
      label: t.contact.info.location,
      value: 'Bogor, Indonesia',
    },
    {
      icon: Clock,
      label: t.contact.info.availability,
      value: t.contact.info.availabilityStatus,
    },
  ];

  return (
    <SectionWrapper id="contact" dark>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {t.contact.title}
          </h2>
          <p className="text-gray-400 text-lg">{t.contact.subtitle}</p>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-purple-400 mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="space-y-6">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <div
                  key={index}
                  className="bg-gradient-to-br from-purple-950/30 to-black border border-purple-900/30 rounded-xl p-6 hover:border-purple-700/50 transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-purple-800 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-1">{info.label}</h3>
                      <p className="text-gray-400 text-sm">{info.value}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-2">
            <form
              onSubmit={handleSubmit}
              className="bg-gradient-to-br from-purple-950/30 to-black border border-purple-900/30 rounded-2xl p-8 space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={t.contact.form.name}
                    required
                    className="bg-black/50 border-purple-900/50 text-white placeholder:text-gray-500 focus:border-purple-600"
                  />
                </div>
                <div>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={t.contact.form.email}
                    required
                    className="bg-black/50 border-purple-900/50 text-white placeholder:text-gray-500 focus:border-purple-600"
                  />
                </div>
              </div>

              <div>
                <Input
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder={t.contact.form.subject}
                  required
                  className="bg-black/50 border-purple-900/50 text-white placeholder:text-gray-500 focus:border-purple-600"
                />
              </div>

              <div>
                <Textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={t.contact.form.message}
                  required
                  rows={6}
                  className="bg-black/50 border-purple-900/50 text-white placeholder:text-gray-500 focus:border-purple-600 resize-none"
                />
              </div>

              {status === 'success' && (
                <div className="bg-green-950/50 border border-green-800 text-green-300 px-4 py-3 rounded-lg">
                  {t.contact.form.success}
                </div>
              )}

              {status === 'error' && (
                <div className="bg-red-950/50 border border-red-800 text-red-300 px-4 py-3 rounded-lg">
                  {t.contact.form.error}
                </div>
              )}

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-purple-600 to-purple-800 hover:from-purple-700 hover:to-purple-900 text-white shadow-lg shadow-purple-900/50 transition-all duration-300"
              >
                {isSubmitting ? t.contact.form.sending : t.contact.form.send}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Contact;
