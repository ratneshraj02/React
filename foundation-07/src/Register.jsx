import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { authService } from './services/authService';

export default function Register({ onAuthSuccess, onSwitch }) {
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      username: 'doejohn',
      email: 'user.email@domain.com',
      password: 'test@123',
      role: 'User',
    },
    mode: 'onTouched',
  });

  const onSubmit = async (data) => {
    setError(null);
    setLoading(true);
    try {
      const res = await authService.register(data);
      onAuthSuccess(res);
    } catch (err) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Create account</h2>
          <p>Join us today — it only takes a minute</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          {error && (
            <div className="alert alert-error" role="alert">
              {error}
            </div>
          )}

          <div className="field">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              autoComplete="username"
              placeholder="doejohn"
              aria-invalid={errors.username ? 'true' : 'false'}
              {...register('username', {
                required: 'Username is required',
                minLength: {
                  value: 3,
                  message: 'Username must be at least 3 characters',
                },
              })}
            />
            {errors.username && (
              <span className="helper-text error">{errors.username.message}</span>
            )}
          </div>

          <div className="field">
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              aria-invalid={errors.email ? 'true' : 'false'}
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Please enter a valid email address',
                },
              })}
            />
            {errors.email && (
              <span className="helper-text error">{errors.email.message}</span>
            )}
          </div>

          <div className="field password-field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              autoComplete="new-password"
              placeholder="••••••••"
              aria-invalid={errors.password ? 'true' : 'false'}
              {...register('password', {
                required: 'Password is required',
                minLength: {
                  value: 6,
                  message: 'Password must be at least 6 characters',
                },
              })}
            />
            {errors.password && (
              <span className="helper-text error">{errors.password.message}</span>
            )}
          </div>

          <div className="field">
            <label htmlFor="role">Role</label>
            <select
              id="role"
              name="role"
              aria-invalid={errors.role ? 'true' : 'false'}
              {...register('role')}
            >
              <option value="User">User</option>
              <option value="ADMIN">Admin</option>
            </select>
            {errors.role && <span className="helper-text error">{errors.role.message}</span>}
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Creating account…' : 'Register'}
          </button>

          <div className="footer">
            Already have an account?{' '}
            <a href="#" onClick={(e) => { e.preventDefault(); onSwitch(); }}>
              Sign in
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
