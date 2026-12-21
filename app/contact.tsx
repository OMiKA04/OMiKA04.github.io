const field = "w-full rounded-xl border border-text-secondary/20 bg-text-secondary/5 px-4 py-4 text-text-primary placeholder:text-text-secondary"

export default function Contact() {
  return (
    <section id="contact" className="w-full max-w-7xl mx-auto py-24 border-t border-text-secondary/10">
      <div className="px-6 md:px-12 mb-12">
        <h2 className="text-sm font-bold tracking-[0.2em] text-text-secondary uppercase mb-4">Get in touch</h2>
        <h3 className="text-4xl md:text-6xl font-black text-text-primary tracking-tighter">Contact me</h3>
      </div>
      <div className="px-6 md:px-12 grid md:grid-cols-5 gap-10">
        <div className="md:col-span-2 font-semibold text-text-primary">
          <p className="text-text-secondary mb-6">Have a junior role or a project in mind?</p>
          <a href="mailto:omikad4@gmail.com" className="break-all">omikad4@gmail.com</a>
          <div className="mt-6 flex gap-6">
            <a href="https://github.com/OMiKA04" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/omika-gamage-198123324/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>

        {/* FormSubmit emails each message. It must be activated once from the inbox. */}
        <form action="https://formsubmit.co/omikad4@gmail.com" method="POST" className="md:col-span-3 flex flex-col gap-6">
          <input type="hidden" name="_subject" value="New message from your portfolio" />
          <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />
          <input name="name" required autoComplete="name" aria-label="Your name" placeholder="Your name" className={field} />
          <input type="email" name="email" required autoComplete="email" aria-label="Your email" placeholder="Your email" className={field} />
          <textarea name="message" required rows={6} aria-label="Your message" placeholder="Leave a message" className={field} />
          <button type="submit" className="self-start cursor-pointer font-bold bg-text-primary text-background px-8 py-4 rounded-xl">Send</button>
        </form>
      </div>
    </section>
  )
}
