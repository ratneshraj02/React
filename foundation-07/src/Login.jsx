import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { authService } from './services/authService';

export default function Login({ onAuthSuccess, onSwitch }) {
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: 'user.email@domain.com',
      password: 'test@123',
    },
    mode: 'onTouched',
  });

  const onSubmit = async (data) => {
    setError(null);
    setLoading(true);
    try {
      const res = await authService.login(data);
      onAuthSuccess(res);
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Welcome back</h2>
          <p>Sign in to your account</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          {error && (
            <div className="alert alert-error" role="alert">
              {error}
            </div>
          )}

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
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="••••••••"
              aria-invalid={errors.password ? 'true' : 'false'}
              {...register('password', { required: 'Password is required' })}
            />
            <button
              type="button"
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? '🙈' : '👁'}
            </button>
            {errors.password && (
              <span className="helper-text error">{errors.password.message}</span>
            )}
          </div>

          <div className="field row remember">
            <input id="remember" type="checkbox" defaultChecked />
            <label htmlFor="remember" className="label-small">
              Remember me
            </label>
            <a href="#" className="forgot">
              Forgot password?
            </a>
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Signing in…' : 'Sign in'}
          </button>

          <div className="footer">
            Don't have an account?{' '}
            <a href="#" onClick={(e) => { e.preventDefault(); onSwitch(); }}>
              Create an account
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
