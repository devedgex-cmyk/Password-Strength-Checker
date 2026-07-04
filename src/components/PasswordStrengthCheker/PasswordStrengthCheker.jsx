import React, { useMemo, useState } from 'react'
import './PasswordStrengthCheker.css'
import EyeIcon from '../EyeIcon/EyeIcon'

const PasswordStrengthCheker = () => {
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)

    const criteria = useMemo(() => ({
        length8: password.length >= 8,
        uppercase: /[A-Z]/.test(password),
        lowercase: /[a-z]/.test(password),
        number: /[0-9]/.test(password),
        symbols: /[^A-Za-z0-9]/.test(password),
        length12: password.length >= 12,
    }), [password])

    const score = useMemo(() => {
        let value = 0
        if (criteria.length8) value++
        if (criteria.uppercase) value++
        if (criteria.lowercase) value++
        if (criteria.number) value++
        if (criteria.symbols) value++
        if (criteria.length12) value++
        return value
    }, [criteria])

    const segmentFilled = useMemo(() => {
        if (score === 0) return 0
        if (score === 1) return 1
        if (score === 2) return 2
        if (score === 3) return 3
        if (score >= 4 && score <= 5) return 4
        return 5
    }, [score])

    const strength = useMemo(() => {
        if (score === 0) return { label: 'Very Weak', color: '#ff4d4f', percent: 0 }
        if (segmentFilled === 1) return { label: 'Very Weak', color: '#ff4d4f', percent: 20 }
        if (segmentFilled === 2) return { label: 'Weak', color: '#faad14', percent: 40 }
        if (segmentFilled === 3) return { label: 'Medium', color: '#fadb14', percent: 60 }
        if (segmentFilled === 4) return { label: 'Strong', color: '#52c41a', percent: 80 }
        return { label: 'Very Strong', color: '#13c2c2', percent: 100 }
    }, [score, segmentFilled])

    const getMissingRequirement = () => {
        if (password.length === 0) return 'Please enter a password.'

        const missing = []

        if (!criteria.lowercase) missing.push('lowercase')
        if (!criteria.uppercase) missing.push('uppercase')
        if (!criteria.number) missing.push('numbers')
        if (!criteria.symbols) missing.push('symbols')
        if (!criteria.length8) missing.push('8+ chars')

        if (missing.length === 0 && !criteria.length12) {
            return 'Add more characters for max strength.'
        }

        if (missing.length === 0) {
            return 'Password meets all requirements!'
        }

        return `Add ${missing.join(', ')}.`;
    }

    return (
        <div className="strength-checker-card">
            <h1 className="title">Check Password Strength</h1>

            <div className="input-container">
                <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Type your password"
                    className="password-input"
                />
                <div className="icon-group">
                    <EyeIcon visible={showPassword} onClick={() => setShowPassword((prev) => !prev)} />
                </div>
            </div>

            <div className="segments-container">
                {[...Array(5)].map((_, i) => (
                    <div
                        key={i}
                        className="segment"
                        style={{
                            backgroundColor: i < segmentFilled ? strength.color : '#2d2d3f',
                            boxShadow: i < segmentFilled ? `0 0 8px ${strength.color}80` : 'none',
                        }}
                    />
                ))}
            </div>

            <div className="strength-header">
                <span style={{ color: strength.color }} className="strength-label">
                    {strength.label}
                </span>

                <span style={{ color: strength.color }} className="strength-percent">
                    {strength.percent}%
                </span>
            </div>

            <div className="container-grid">
                <div className={`criterion ${criteria.length8 ? 'met' : ''}`}>
                    <span className="dot"></span>
                    8+ chars
                </div>
                <div className={`criterion ${criteria.uppercase ? 'met' : ''}`}>
                    <span className="dot"></span>
                    UpperCase
                </div>
                <div className={`criterion ${criteria.lowercase ? 'met' : ''}`}>
                    <span className="dot"></span>
                    LowerCase
                </div>
                <div className={`criterion ${criteria.number ? 'met' : ''}`}>
                    <span className="dot"></span>
                    Number
                </div>
                <div className={`criterion ${criteria.symbols ? 'met' : ''}`}>
                    <span className="dot"></span>
                    Symbols
                </div>
                <div className={`criterion ${criteria.length12 ? 'met' : ''}`}>
                    <span className="dot"></span>
                    12+ chars
                </div>
            </div>

            <div className="suggestion-box">
                <span
                    className="suggestion-dot"
                    style={{ backgroundColor: strength.percent === 100 ? '#13c2c2' : '#ff4d4f' }}
                ></span>
                <div className="suggestion-text">{getMissingRequirement()}</div>
            </div>
        </div>
    )
}

export default PasswordStrengthCheker
