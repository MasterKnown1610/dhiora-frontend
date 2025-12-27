import { useEffect, useState, useRef } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import '../App.css'

// Google Form: Dhiora Career Form
// Link: https://docs.google.com/forms/d/e/1FAIpQLSdDYCVAEesCU-w45y1ioplwcFWl0fao28fBRjOA31RFZY29rQ/viewform?usp=dialog
// This form is used for ALL job application forms (all roles)
const GOOGLE_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSdDYCVAEesCU-w45y1ioplwcFWl0fao28fBRjOA31RFZY29rQ/formResponse'

const jobRoles = [
  'Frontend Developer Intern',
  'Backend Developer Intern',
  'UI Designer Intern',
  'HR Intern',
  'Sales and Marketing Intern',
  'BPO Intern',
]

export default function Apply() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const formRef = useRef(null)
  
  const [role, setRole] = useState(searchParams.get('role') || 'General Application')
  const [values, setValues] = useState({
    name: '',
    email: '',
    mobile: '',
    college: '',
    degree: '',
    branch: '',
    resumeLink: '',
    whyJoin: '',
    roleSelect: '',
  })
  const [errors, setErrors] = useState({})
  const [isFormHidden, setIsFormHidden] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')
  const [showRoleDropdown, setShowRoleDropdown] = useState(role === 'General Application')

  useEffect(() => {
    window.scrollTo(0, 0)
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  const validateName = (name) => {
    if (!name.trim()) return 'Name is required'
    if (/\d/.test(name)) return 'Name cannot contain numbers'
    if (name.trim().length < 2) return 'Name must be at least 2 characters'
    return ''
  }

  const validateEmail = (email) => {
    if (!email.trim()) return 'Email is required'
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) return 'Please enter a valid email address'
    return ''
  }

  const validateMobile = (mobile) => {
    if (!mobile.trim()) return 'Mobile number is required'
    const mobileRegex = /^[0-9+\s()-]{10,}$/
    if (!mobileRegex.test(mobile)) return 'Please enter a valid mobile number'
    return ''
  }

  const validateCollege = (college) => {
    if (!college.trim()) return 'College name is required'
    return ''
  }

  const validateDegree = (degree) => {
    if (!degree.trim()) return 'Degree is required'
    return ''
  }

  const validateBranch = (branch) => {
    if (!branch.trim()) return 'Branch is required'
    return ''
  }

  const validateResumeLink = (link) => {
    if (!link.trim()) return 'Resume Drive Link is required'
    try {
      new URL(link)
      if (!link.includes('drive.google.com') && !link.includes('docs.google.com')) {
        return 'Please enter a valid Google Drive link'
      }
    } catch (e) {
      return 'Please enter a valid URL'
    }
    return ''
  }

  const validateRole = (selectedRole) => {
    if (!selectedRole || selectedRole.trim() === '') {
      return 'Please select a role'
    }
    return ''
  }

  const showError = (fieldId, message) => {
    setErrors(prev => ({ ...prev, [fieldId]: message }))
    const field = document.getElementById(fieldId)
    if (field) {
      field.classList.add('error')
      field.scrollIntoView({ behavior: 'smooth', block: 'center' })
      field.focus()
    }
  }

  const clearError = (fieldId) => {
    setErrors(prev => {
      const newErrors = { ...prev }
      delete newErrors[fieldId]
      return newErrors
    })
    const field = document.getElementById(fieldId)
    if (field) {
      field.classList.remove('error')
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues(prev => ({ ...prev, [name]: value }))
    clearError(name)
  }

  const handleRoleSelectChange = (e) => {
    const selectedRole = e.target.value
    setValues(prev => ({ ...prev, roleSelect: selectedRole }))
    setRole(selectedRole)
    clearError('roleSelect')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    let currentRole = role
    if (role === 'General Application') {
      currentRole = values.roleSelect
      if (!currentRole) {
        showError('roleSelect', 'Please select a role')
        return
      }
    }

    const validationErrors = {}
    let hasError = false

    if (showRoleDropdown) {
      const roleError = validateRole(currentRole)
      if (roleError) {
        validationErrors.roleSelect = roleError
        hasError = true
      }
    }

    const nameError = validateName(values.name)
    if (nameError) {
      validationErrors.name = nameError
      hasError = true
    }

    const emailError = validateEmail(values.email)
    if (emailError) {
      validationErrors.email = emailError
      hasError = true
    }

    const mobileError = validateMobile(values.mobile)
    if (mobileError) {
      validationErrors.mobile = mobileError
      hasError = true
    }

    const collegeError = validateCollege(values.college)
    if (collegeError) {
      validationErrors.college = collegeError
      hasError = true
    }

    const degreeError = validateDegree(values.degree)
    if (degreeError) {
      validationErrors.degree = degreeError
      hasError = true
    }

    const branchError = validateBranch(values.branch)
    if (branchError) {
      validationErrors.branch = branchError
      hasError = true
    }

    const resumeLinkError = validateResumeLink(values.resumeLink)
    if (resumeLinkError) {
      validationErrors.resumeLink = resumeLinkError
      hasError = true
    }

    if (hasError) {
      setErrors(validationErrors)
      Object.keys(validationErrors).forEach(fieldId => {
        showError(fieldId, validationErrors[fieldId])
      })
      return
    }

    // Disable form
    const form = e.target
    form.classList.add('form-disabled')
    const submitBtn = form.querySelector('.submit-btn')
    if (submitBtn) {
      submitBtn.disabled = true
      submitBtn.textContent = 'Submitting...'
    }

    // Prepare data for Google Forms
    // Entry IDs mapped to Google Form fields (matching the form structure):
    // - entry.703756684: Name
    // - entry.857233631: E-mail
    // - entry.1614641659: Mobile No
    // - entry.1264161773: Collage Name
    // - entry.1934756017: Degree
    // - entry.1865419196: Branch
    // - entry.1306025729: Resume Link Upload from Drive
    // - entry.1625678013: Role
    // - entry.2018199210: Why you want to join with us?
    
    // Use URLSearchParams for URL-encoded submission (Google Forms preferred method)
    const formData = new URLSearchParams()
    formData.append('entry.703756684', values.name)
    formData.append('entry.857233631', values.email)
    formData.append('entry.1614641659', values.mobile)
    formData.append('entry.1264161773', values.college)
    formData.append('entry.1934756017', values.degree)
    formData.append('entry.1865419196', values.branch)
    formData.append('entry.1306025729', values.resumeLink)
    formData.append('entry.1625678013', currentRole)
    formData.append('entry.2018199210', values.whyJoin || '')

    // Submit to Google Forms using URL-encoded data
    // Using only fetch method to avoid duplicate submissions
    try {
      await fetch(GOOGLE_FORM_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formData.toString(),
      })
      console.log('Form submitted successfully to Google Forms')
    } catch (error) {
      console.error('Form submission error:', error)
      // With no-cors mode, we can't see the response, but the request is still sent
    }

    // Clear form
    setValues({
      name: '',
      email: '',
      mobile: '',
      college: '',
      degree: '',
      branch: '',
      resumeLink: '',
      whyJoin: '',
      roleSelect: '',
    })

    // Hide form and show success
    setIsFormHidden(true)
    setSuccessMessage(`You have successfully applied to ${currentRole}`)

    // After 5 seconds, navigate to careers
    setTimeout(() => {
      navigate('/careers')
    }, 5000)
  }

  const getInputClass = (fieldName) => {
    return errors[fieldName] ? 'input-control input-control--error' : 'input-control'
  }

  return (
    <div className="apply-page-container">
      <div className="apply-page-content">
        <div className="apply-page-header">
          <a href="/" className="apply-page-logo">
            Dhiora
          </a>
          <h1 className="apply-page-title">
            Job Application Form
          </h1>
          <p className="apply-page-subtitle">
            Apply for: {role}
          </p>
        </div>

        {!isFormHidden && (
          <form ref={formRef} className="resume-form-fullpage apply-form-container" onSubmit={handleSubmit} noValidate>
            {showRoleDropdown && (
              <div className="form-row">
                <label htmlFor="roleSelect">
                  Role <span className="required-star" aria-hidden="true">*</span>
                </label>
                <div className="input-wrapper">
                  <select
                    id="roleSelect"
                    name="roleSelect"
                    className={getInputClass('roleSelect')}
                    value={values.roleSelect}
                    onChange={handleRoleSelectChange}
                  >
                    <option value="">Select a role</option>
                    {jobRoles.map((jobRole) => (
                      <option key={jobRole} value={jobRole}>
                        {jobRole}
                      </option>
                    ))}
                  </select>
                </div>
                {errors.roleSelect && <span className="form-error">{errors.roleSelect}</span>}
              </div>
            )}

            <div className="form-row">
              <label htmlFor="name">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
                Name <span className="required-star" aria-hidden="true">*</span>
              </label>
              <div className="input-wrapper">
                <input
                  id="name"
                  name="name"
                  type="text"
                  className={getInputClass('name')}
                  value={values.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                />
              </div>
              {errors.name && <span className="form-error">{errors.name}</span>}
            </div>

            <div className="form-row">
              <label htmlFor="email">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
                Email <span className="required-star" aria-hidden="true">*</span>
              </label>
              <div className="input-wrapper">
                <input
                  id="email"
                  name="email"
                  type="email"
                  className={getInputClass('email')}
                  value={values.email}
                  onChange={handleChange}
                  placeholder="name@email.com"
                />
              </div>
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>

            <div className="form-row">
              <label htmlFor="mobile">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                Mobile No <span className="required-star" aria-hidden="true">*</span>
              </label>
              <div className="input-wrapper">
                <input
                  id="mobile"
                  name="mobile"
                  type="tel"
                  className={getInputClass('mobile')}
                  value={values.mobile}
                  onChange={handleChange}
                  placeholder="+91 90000 00000"
                />
              </div>
              {errors.mobile && <span className="form-error">{errors.mobile}</span>}
            </div>

            <div className="form-row">
              <label htmlFor="college">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
                </svg>
                College <span className="required-star" aria-hidden="true">*</span>
              </label>
              <div className="input-wrapper">
                <input
                  id="college"
                  name="college"
                  type="text"
                  className={getInputClass('college')}
                  value={values.college}
                  onChange={handleChange}
                  placeholder="Enter your college name"
                />
              </div>
              {errors.college && <span className="form-error">{errors.college}</span>}
            </div>

            <div className="form-row">
              <label htmlFor="degree">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                  <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
                </svg>
                Degree <span className="required-star" aria-hidden="true">*</span>
              </label>
              <div className="input-wrapper">
                <input
                  id="degree"
                  name="degree"
                  type="text"
                  className={getInputClass('degree')}
                  value={values.degree}
                  onChange={handleChange}
                  placeholder="Enter your degree"
                />
              </div>
              {errors.degree && <span className="form-error">{errors.degree}</span>}
            </div>

            <div className="form-row">
              <label htmlFor="branch">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                Branch <span className="required-star" aria-hidden="true">*</span>
              </label>
              <div className="input-wrapper">
                <input
                  id="branch"
                  name="branch"
                  type="text"
                  className={getInputClass('branch')}
                  value={values.branch}
                  onChange={handleChange}
                  placeholder="Enter your branch"
                />
              </div>
              {errors.branch && <span className="form-error">{errors.branch}</span>}
            </div>

            <div className="form-row">
              <label htmlFor="resumeLink">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="17 8 12 3 7 8"></polyline>
                  <line x1="12" y1="3" x2="12" y2="15"></line>
                </svg>
                Resume Link Upload from Drive <span className="required-star" aria-hidden="true">*</span>
              </label>
              <div className="input-wrapper">
                <input
                  id="resumeLink"
                  name="resumeLink"
                  type="url"
                  className={getInputClass('resumeLink')}
                  value={values.resumeLink}
                  onChange={handleChange}
                  placeholder="https://drive.google.com/..."
                />
              </div>
              {errors.resumeLink && <span className="form-error">{errors.resumeLink}</span>}
              <p className="file-upload-hint">
                Upload your resume to Google Drive and paste the shareable link here
              </p>
            </div>

            <div className="form-row">
              <label htmlFor="whyJoin">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                </svg>
                Why you want to join with us
              </label>
              <div className="input-wrapper">
                <textarea
                  id="whyJoin"
                  name="whyJoin"
                  className={getInputClass('whyJoin')}
                  value={values.whyJoin}
                  onChange={handleChange}
                  placeholder="Tell us why you're interested in joining Dhiora Solutions..."
                  rows="4"
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary form-submit resume-submit-btn">
              <span>Submit Application</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
          </form>
        )}

        {isFormHidden && successMessage && (
          <div className="form-status form-status--success is-visible" style={{ background: '#10b981', color: '#ffffff', padding: '2.5rem', borderRadius: '16px', textAlign: 'center', animation: 'fadeIn 0.5s ease-out' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.75rem', color: '#ffffff' }}>
              Thank you for applying to Dhiora Solutions
            </h2>
            <p style={{ fontSize: '1.125rem', color: '#ffffff', opacity: 0.95 }}>
              {successMessage}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

