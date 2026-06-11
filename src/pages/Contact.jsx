import React, { useState } from 'react'
import { toast } from 'react-toastify'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    guests: '2 Guests',
    dateTime: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast.error('Please fill in all fields.')
      return
    }

    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      if (formData.subject === 'Table Reservation') {
        toast.success(`Reserved for ${formData.guests} on ${formData.dateTime}`)
      } else {
        toast.success('Message sent!')
      }
      setFormData({
        name: '',
        email: '',
        subject: 'General Inquiry',
        guests: '2 Guests',
        dateTime: '',
        message: '',
      })
    }, 1000)
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-zinc-900">Contact & Reservations</h1>
        <p className="text-sm text-zinc-500 mt-1">Book a table or reach out to us.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Info Column */}
        <div className="border border-zinc-200 rounded p-6 bg-zinc-50 space-y-4 h-fit">
          <h3 className="font-bold text-zinc-900">Our Details</h3>
          <div className="text-sm space-y-2 text-zinc-700">
            <p><strong>Address:</strong> Masangalli, Kathmandu, Nepal</p>
            <p><strong>Phone:</strong> +977-1-4240000</p>
            <p><strong>Email:</strong> hello@narayandaikitchen.com</p>
            <p><strong>Hours:</strong> Sun - Fri (10am - 10pm), Sat (11am - 9pm)</p>
          </div>
        </div>

        {/* Form Column */}
        <div className="md:col-span-2 border border-zinc-200 rounded p-6 bg-white">
          <form onSubmit={handleSubmit} className="space-y-4">
            <h3 className="text-xl font-bold text-zinc-900 mb-2">Send a Message</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-zinc-600">Full Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-3 py-1.5 border border-zinc-300 rounded text-sm focus:outline-none focus:border-amber-500"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-zinc-600">Email</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-3 py-1.5 border border-zinc-300 rounded text-sm focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-zinc-600">Subject</label>
              <select
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full px-3 py-1.5 border border-zinc-300 rounded text-sm bg-white focus:outline-none focus:border-amber-500"
              >
                <option value="General Inquiry">General Inquiry</option>
                <option value="Table Reservation">Table Reservation</option>
                <option value="Catering & Events">Catering & Events</option>
                <option value="Feedback">Feedback</option>
              </select>
            </div>

            {formData.subject === 'Table Reservation' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-amber-50 border border-amber-200 rounded">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-zinc-700">Guests</label>
                  <select
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    className="w-full px-3 py-1.5 border border-zinc-300 rounded text-sm bg-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="1 Guest">1 Guest</option>
                    <option value="2 Guests">2 Guests</option>
                    <option value="3 Guests">3 Guests</option>
                    <option value="4 Guests">4 Guests</option>
                    <option value="5+ Guests">5+ Guests</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-zinc-700">Date & Time</label>
                  <input
                    type="datetime-local"
                    name="dateTime"
                    required
                    value={formData.dateTime}
                    onChange={handleChange}
                    className="w-full px-3 py-1.5 border border-zinc-300 rounded text-sm focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1">
              <label className="text-xs font-semibold text-zinc-600">Message</label>
              <textarea
                name="message"
                required
                rows="4"
                value={formData.message}
                onChange={handleChange}
                className="w-full px-3 py-1.5 border border-zinc-300 rounded text-sm focus:outline-none focus:border-amber-500 resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-2 bg-zinc-900 hover:bg-zinc-800 text-white font-semibold text-sm rounded transition-colors disabled:opacity-50"
            >
              {isSubmitting ? 'Submitting...' : 'Submit'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Contact