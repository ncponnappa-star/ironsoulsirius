import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp';
import { toast } from '@/hooks/use-toast';
import { Phone, CheckCircle, Loader2 } from 'lucide-react';

interface PhoneVerificationProps {
  onVerified: (phone: string) => void;
  onSkip?: () => void;
}

export const PhoneVerification = ({ onVerified, onSkip }: PhoneVerificationProps) => {
  const [step, setStep] = useState<'input' | 'verify'>('input');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [canResend, setCanResend] = useState(false);
  const [countdown, setCountdown] = useState(0);

  const startCountdown = () => {
    setCanResend(false);
    setCountdown(30);
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setCanResend(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleSendOTP = async () => {
    if (!phone || phone.length < 10) {
      toast({
        title: 'Invalid phone number',
        description: 'Please enter a valid 10-digit phone number',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    try {
      const { data: session } = await supabase.auth.getSession();
      
      const response = await supabase.functions.invoke('phone-verification', {
        body: { action: 'send', phone },
        headers: session?.session?.access_token 
          ? { Authorization: `Bearer ${session.session.access_token}` }
          : undefined,
      });

      if (response.error) {
        throw new Error(response.error.message);
      }

      if (response.data?.success) {
        setStep('verify');
        startCountdown();
        toast({
          title: 'OTP Sent',
          description: `Verification code sent to +91 ${phone}`,
        });
      } else {
        throw new Error(response.data?.error || 'Failed to send OTP');
      }
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to send OTP',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOTP = async () => {
    if (otp.length !== 6) {
      toast({
        title: 'Invalid OTP',
        description: 'Please enter the 6-digit code',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    try {
      const { data: session } = await supabase.auth.getSession();
      
      const response = await supabase.functions.invoke('phone-verification', {
        body: { action: 'verify', phone, otp },
        headers: session?.session?.access_token 
          ? { Authorization: `Bearer ${session.session.access_token}` }
          : undefined,
      });

      if (response.error) {
        throw new Error(response.error.message);
      }

      if (response.data?.success) {
        toast({
          title: 'Phone Verified!',
          description: 'Your phone number has been verified successfully.',
        });
        onVerified(`+91${phone}`);
      } else {
        throw new Error(response.data?.error || 'Invalid OTP');
      }
    } catch (error: any) {
      toast({
        title: 'Verification Failed',
        description: error.message || 'Invalid OTP. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOTP = async () => {
    setIsLoading(true);
    try {
      const { data: session } = await supabase.auth.getSession();
      
      const response = await supabase.functions.invoke('phone-verification', {
        body: { action: 'resend', phone },
        headers: session?.session?.access_token 
          ? { Authorization: `Bearer ${session.session.access_token}` }
          : undefined,
      });

      if (response.error) {
        throw new Error(response.error.message);
      }

      if (response.data?.success) {
        startCountdown();
        toast({
          title: 'OTP Resent',
          description: 'A new verification code has been sent.',
        });
      } else {
        throw new Error(response.data?.error || 'Failed to resend OTP');
      }
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to resend OTP',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
          <Phone className="h-6 w-6 text-primary" />
        </div>
        <h3 className="text-xl font-semibold">
          {step === 'input' ? 'Verify Your Phone' : 'Enter Verification Code'}
        </h3>
        <p className="text-muted-foreground mt-2 text-sm">
          {step === 'input'
            ? 'We\'ll send a verification code to your phone'
            : `Enter the 6-digit code sent to +91 ${phone}`}
        </p>
      </div>

      {step === 'input' ? (
        <div className="space-y-4">
          <div className="flex gap-2">
            <div className="flex items-center px-3 bg-muted rounded-md text-sm text-muted-foreground">
              +91
            </div>
            <Input
              type="tel"
              placeholder="Enter 10-digit number"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
              className="flex-1"
            />
          </div>
          
          <Button
            onClick={handleSendOTP}
            disabled={isLoading || phone.length < 10}
            className="w-full"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Sending...
              </>
            ) : (
              'Send Verification Code'
            )}
          </Button>

          {onSkip && (
            <Button
              variant="ghost"
              onClick={onSkip}
              className="w-full text-muted-foreground"
            >
              Skip for now
            </Button>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex justify-center">
            <InputOTP
              maxLength={6}
              value={otp}
              onChange={(value) => setOtp(value)}
            >
              <InputOTPGroup>
                <InputOTPSlot index={0} />
                <InputOTPSlot index={1} />
                <InputOTPSlot index={2} />
                <InputOTPSlot index={3} />
                <InputOTPSlot index={4} />
                <InputOTPSlot index={5} />
              </InputOTPGroup>
            </InputOTP>
          </div>

          <Button
            onClick={handleVerifyOTP}
            disabled={isLoading || otp.length !== 6}
            className="w-full"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Verifying...
              </>
            ) : (
              <>
                <CheckCircle className="h-4 w-4 mr-2" />
                Verify Phone
              </>
            )}
          </Button>

          <div className="flex items-center justify-between text-sm">
            <button
              onClick={() => {
                setStep('input');
                setOtp('');
              }}
              className="text-muted-foreground hover:text-foreground"
            >
              Change number
            </button>
            <button
              onClick={handleResendOTP}
              disabled={!canResend || isLoading}
              className={`${
                canResend ? 'text-primary hover:underline' : 'text-muted-foreground'
              }`}
            >
              {countdown > 0 ? `Resend in ${countdown}s` : 'Resend code'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
