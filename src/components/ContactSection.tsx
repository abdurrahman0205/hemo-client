import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

const textareaClassName =
  "flex min-h-[120px] w-full resize-none rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 dark:bg-[#161013]";

const ContactSection = () => {
  return (
    <section id="contact" className="w-full bg-background py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Section Heading */}
        <div className="mb-10 text-center">
          <span className="inline-block rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold tracking-wider text-hemo uppercase dark:bg-rose-950/60 dark:text-rose-300">
            Contact Us
          </span>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Need help or have a question?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground sm:text-base">
            Reach out to our volunteer coordination team for urgent blood
            request support, donor verification, or general inquiries.
          </p>
        </div>

        {/* 2-Column Split Card Layout */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column: Crimson Hotline & Info Panel */}
          <Card className="bg-hemo-gradient overflow-hidden border-white/10 text-white shadow-lg lg:col-span-5 dark:border-rose-900/40">
            <CardContent className="flex h-full flex-col justify-between space-y-8 p-6 sm:p-8">
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-white">
                  Emergency Support Desk
                </h3>
                <p className="text-sm leading-relaxed text-rose-100/90">
                  Our team monitors urgent requests around the clock to connect
                  patients with verified donors as quickly as possible.
                </p>
              </div>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15">
                    <Phone className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-rose-200">
                      Emergency Hotline
                    </p>
                    <p className="mt-0.5 font-semibold text-white">
                      +880 1700-000000
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15">
                    <Mail className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-rose-200">
                      Email Support
                    </p>
                    <p className="mt-0.5 font-semibold text-white">
                      support@hemo.org
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15">
                    <MapPin className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-rose-200">
                      Coordination Hub
                    </p>
                    <p className="mt-0.5 font-semibold text-white">
                      Dhaka, Bangladesh
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-xs text-rose-50">
                <Clock className="h-4 w-4 shrink-0 text-rose-200" />
                <span>Available 24/7 for urgent blood requests</span>
              </div>
            </CardContent>
          </Card>

          {/* Right Column: Contact Form Card */}
          <Card className="border-border bg-card shadow-sm lg:col-span-7">
            <CardContent className="p-6 sm:p-8">
              <form className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="contact-name">Full Name</Label>
                    <Input
                      id="contact-name"
                      name="name"
                      type="text"
                      placeholder="Your name"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contact-email">Email</Label>
                    <Input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact-subject">Subject</Label>
                  <Input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="Urgent request help / General question"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact-message">Message</Label>
                  <textarea
                    id="contact-message"
                    name="message"
                    placeholder="Write your message here..."
                    required
                    className={textareaClassName}
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full gap-2 bg-hemo font-semibold text-white hover:bg-hemo-dark sm:w-auto sm:px-6"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
