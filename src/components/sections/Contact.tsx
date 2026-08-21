import { useState, type ChangeEvent, type SubmitEvent } from "react";
import { RevealOnScroll } from "../RevealOnScroll";
import emailjs from 'emailjs-com'
const SERVICE_ID = import.meta.env.VITE_EMAIL_JS_SERVICE_ID
const TEMPLATE_ID = import.meta.env.VITE_EMAIL_JS_TEMPLATE_ID
const PUBLIC_KEY = import.meta.env.VITE_EMAIL_JS_PUBLIC_KEY

interface FormData {
    name: string,
    email: string,
    message: string
}

export function Contact () {

    const [formData, setFormData] = useState<FormData>({
        name: "",
        email: "",
        message: ""
    })

    const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
    
        emailjs.send(SERVICE_ID, TEMPLATE_ID, {
            message: formData.message,
            from_name: formData.name,
            email: formData.email || ""
        }, PUBLIC_KEY)
        .then(() => {
            alert(`Message Sent`)
            setFormData({
                name: "",
                email: "",
                message: ""
            })
        })
        .catch(() => alert(`Something went wrong. Please try again.`))
    }

    return (
        <section
            id="contact"
            className="min-h-screen flex items-center justify-center py-20"
        >
            <RevealOnScroll>
                <div className="px-4 w-150">
                    <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text
                    text-transparent text-center"
                    >
                        Get In Touch
                    </h2>
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        <div className="relative">
                            <input type="text" id="name" name="name" required placeholder="Name" value={formData.name}
                                onChange={(e) => setFormData({...formData, name: e.target.value})}
                                className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white transition focus:outline-none focus:border-blue-500/20 focus:bg-blue-500/5"/>
                        </div>
                        <div className="relative">
                            <input type="email" id="email" name="email" required placeholder="john.appleseed@email.com" value={formData.email}
                                onChange={(e) => setFormData({...formData, email: e.target.value})}
                                className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white transition focus:outline-none focus:border-blue-500/20 focus:bg-blue-500/5"/>
                        </div>
                        <div className="relative">
                            <textarea id="message" name="message" rows={5} required placeholder="Your Message Here..." value={formData.message}
                                onChange={(e) => setFormData({...formData, message: e.target.value})}
                                className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white transition focus:outline-none focus:border-blue-500/20 focus:bg-blue-500/5"/>
                        </div>

                        <button 
                            type="submit"
                            className="w-full bg-blue-500 text-white py-3 px-6 rounded font-medium transition relative overflow-hidden
                                        hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(59,130,246,0.4)]">
                            Send Message
                        </button>
                    </form>
                </div>
            </RevealOnScroll>

        </section>
    )
}