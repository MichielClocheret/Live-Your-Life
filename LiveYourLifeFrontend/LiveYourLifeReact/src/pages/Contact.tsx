import '../css/Contact.css'
import { useFormik } from 'formik'
import * as Yup from 'yup'

import Navigation from '../components/Navigation'
import Footer from '../components/Footer'
import Button from '../components/Button'

const contactSchema = Yup.object({
  firstName: Yup.string().required('First name is required'),
  lastName: Yup.string().required('Last name is required'),
  email: Yup.string().email('Invalid email address').required('Email is required'),
  subject: Yup.string().required('Subject is required'),
  message: Yup.string().min(10, 'Message must be at least 10 characters').required('Message is required'),
})

const Contact = () => {
  const formik = useFormik({
    initialValues: {
      firstName: '',
      lastName: '',
      email: '',
      subject: '',
      message: '',
    },
    validationSchema: contactSchema,
    onSubmit: () => {
      
    },
  })

  return (
    <>
      <Navigation />
      <div className="contact-page">
        <div className="contact-header">
          <h1>Get in Touch</h1>
          <p>Have a question or want to learn more? Fill in the form and we'll get back to you as soon as possible.</p>
        </div>

        <div className="contact-card">
          <div className="contact-card-bar">
            <h2>Contact Us</h2>
          </div>

          <form className="contact-form" onSubmit={formik.handleSubmit} noValidate>
            <div className="contact-name-row">
              <div className="contact-field">
                <input
                  type="text"
                  placeholder="First name"
                  {...formik.getFieldProps('firstName')}
                  className={formik.touched.firstName && formik.errors.firstName ? 'input-error' : ''}
                />
                {formik.touched.firstName && formik.errors.firstName && (
                  <span className="contact-error">{formik.errors.firstName}</span>
                )}
              </div>
              <div className="contact-field">
                <input
                  type="text"
                  placeholder="Last name"
                  {...formik.getFieldProps('lastName')}
                  className={formik.touched.lastName && formik.errors.lastName ? 'input-error' : ''}
                />
                {formik.touched.lastName && formik.errors.lastName && (
                  <span className="contact-error">{formik.errors.lastName}</span>
                )}
              </div>
            </div>

            <div className="contact-field">
              <input
                type="email"
                placeholder="Email address"
                {...formik.getFieldProps('email')}
                className={formik.touched.email && formik.errors.email ? 'input-error' : ''}
              />
              {formik.touched.email && formik.errors.email && (
                <span className="contact-error">{formik.errors.email}</span>
              )}
            </div>

            <div className="contact-field">
              <input
                type="text"
                placeholder="Subject"
                {...formik.getFieldProps('subject')}
                className={formik.touched.subject && formik.errors.subject ? 'input-error' : ''}
              />
              {formik.touched.subject && formik.errors.subject && (
                <span className="contact-error">{formik.errors.subject}</span>
              )}
            </div>

            <div className="contact-field">
              <textarea
                placeholder="Your message..."
                rows={5}
                {...formik.getFieldProps('message')}
                className={formik.touched.message && formik.errors.message ? 'input-error' : ''}
              />
              {formik.touched.message && formik.errors.message && (
                <span className="contact-error">{formik.errors.message}</span>
              )}
            </div>

            <Button type="submit" text="Send Message" variant="full" />
          </form>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default Contact
