import { useEffect, useState, useRef } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import BrandLogo from '../components/BrandLogo'
import GoogleIcon from '../components/GoogleIcon'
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
            <BrandLogo className="brand-logo apply-page-brand-logo" />
          </a>
          <h1 className="apply-page-title">
            Job Application Form
          </h1>
          <p className="apply-page-subtitle">
            Apply for: {role}
          </p>
        </div>

        {!isFormHidden && (
          <form ref={formRef} className="resume-form-fullpage apply-form-container glass-card" onSubmit={handleSubmit} noValidate>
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
                <GoogleIcon name="person" size={18} />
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
                <GoogleIcon name="mail" size={18} />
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
                <GoogleIcon name="phone" size={18} />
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
                <GoogleIcon name="school" size={18} />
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
                <GoogleIcon name="workspace_premium" size={18} />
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
                <GoogleIcon name="location_on" size={18} />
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
                <GoogleIcon name="upload_file" size={18} />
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
                <GoogleIcon name="chat" size={18} />
                Why you want to join with us
              </label>
              <div className="input-wrapper">
                <textarea
                  id="whyJoin"
                  name="whyJoin"
                  className={getInputClass('whyJoin')}
                  value={values.whyJoin}
                  onChange={handleChange}
                  placeholder="Tell us why you're interested in joining Dhiora Groups..."
                  rows="4"
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-glow form-submit resume-submit-btn">
              <span>Submit Application</span>
              <GoogleIcon name="arrow_forward" size={20} />
            </button>
          </form>
        )}

        {isFormHidden && successMessage && (
          <div className="form-status form-status--success is-visible" style={{ background: '#10b981', color: '#ffffff', padding: '2.5rem', borderRadius: '16px', textAlign: 'center', animation: 'fadeIn 0.5s ease-out' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.75rem', color: '#ffffff' }}>
              Thank you for applying to Dhiora Groups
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

