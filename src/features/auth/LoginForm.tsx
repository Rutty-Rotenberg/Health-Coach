import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowLeft, Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router'
import { Button } from '@/components/ui/Button'
import { TextField } from '@/components/ui/TextField'
import { paths } from '@/lib/paths'
import { getSignInErrorMessage, signIn } from './authService'
import { loginSchema, type LoginValues } from './loginSchema'

/** Signs the user in. The page that shows the form redirects once the profile is loaded. */
export function LoginForm() {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false)
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  })

  async function onSubmit({ email, password }: LoginValues) {
    try {
      await signIn(email, password)
    } catch (error) {
      setError('root', { message: getSignInErrorMessage(error) })
    }
  }

  const VisibilityIcon = isPasswordVisible ? EyeOff : Eye

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <TextField
        label="דוא״ל"
        type="email"
        dir="ltr"
        autoComplete="username"
        placeholder="name@example.co.il"
        error={errors.email?.message}
        {...register('email')}
      />
      <TextField
        label="סיסמה"
        type={isPasswordVisible ? 'text' : 'password'}
        dir="ltr"
        autoComplete="current-password"
        error={errors.password?.message}
        labelAction={
          <Link to={paths.contact} className="text-sm text-primary hover:underline">
            שכחת סיסמה?
          </Link>
        }
        endButton={
          <button
            type="button"
            aria-label={isPasswordVisible ? 'הסתרת הסיסמה' : 'הצגת הסיסמה'}
            onClick={() => setIsPasswordVisible((visible) => !visible)}
            className="flex size-9 items-center justify-center rounded-full text-muted hover:text-ink"
          >
            <VisibilityIcon aria-hidden className="size-5" />
          </button>
        }
        {...register('password')}
      />
      {errors.root && (
        <p role="alert" className="rounded-xl bg-danger/10 px-4 py-3 text-sm text-danger">
          {errors.root.message}
        </p>
      )}
      <Button type="submit" disabled={isSubmitting} className="min-h-12 w-full">
        {isSubmitting ? 'ההתחברות מתבצעת…' : 'כניסה לאזור האישי'}
        <ArrowLeft aria-hidden className="size-5" />
      </Button>
    </form>
  )
}
