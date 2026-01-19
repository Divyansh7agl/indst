import ContactForm from '@/components/ContactForm';

export const metadata = {
    title: 'Contact Us - IndusParts',
    description: 'Get in touch for enquiries, quotes, and support.',
};

export default function ContactPage() {
    return (
        <div className="container mx-auto px-4 py-12">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                    Have a project in mind? Reach out to our engineering team for a custom quote.
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
                <div>
                    <h2 className="text-2xl font-bold mb-6 text-gray-800">Get in Touch</h2>
                    <div className="space-y-6 text-gray-600">
                        <div>
                            <h3 className="font-bold text-gray-900 mb-1">Factory Address</h3>
                            <p>
                                123 Industrial Area, Phase II<br />
                                Basni, Jodhpur<br />
                                Rajasthan, 342005, India
                            </p>
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-900 mb-1">Communication</h3>
                            <p>Email: info@indusparts.com</p>
                            <p>Phone: +91 98765 43210</p>
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-900 mb-1">Business Hours</h3>
                            <p>Monday - Saturday: 9:00 AM - 6:00 PM</p>
                            <p>Sunday: Closed</p>
                        </div>
                    </div>

                    <div className="mt-8 p-6 bg-blue-50 rounded-lg">
                        <h3 className="font-bold text-blue-900 mb-2">Note to Vendors</h3>
                        <p className="text-blue-800 text-sm">
                            Please email your catalogues to procurement@indusparts.com.
                            Do not use the enquiry form for sales solicitations.
                        </p>
                    </div>
                </div>

                <div>
                    <ContactForm />
                </div>
            </div>
        </div>
    );
}
