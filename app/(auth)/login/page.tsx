'use client'
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
} from '@/components/ui/card';
import Image from 'next/image'
// import logo from '@/assets/logo-venn.png'
import backgroundImg from '@/assets/login_bg.png'

const LoginPage = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const projectName = process.env.NEXT_PUBLIC_PROJECT_NAME || "Link Generator Web App";

  const initiateLogin = async () => {
    setIsSubmitting(true);
    // window.location.href = idpUrl;
  }

  return (
    <div 
      className="min-h-screen flex items-center justify-center px-4 relative"
      style={{
        backgroundImage: `url(${backgroundImg.src})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="w-full max-w-sm space-y-6 relative z-10">
        <Card className="bg-white/95 backdrop-blur-sm shadow-xl border-0 rounded-2xl">
          <CardContent className="p-8">
            <div className="flex flex-col items-center space-y-10">
              {/* Logo*/}
              <div className="flex justify-center transform transition-transform duration-300 hover:scale-105">
                <Image
                  // src={logo}
                  width={120}
                  height={120}
                  alt="Venn Logo"
                  className="object-contain drop-shadow-sm"
                />
              </div>
              
              {/* Title*/}
              <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold bg-linear-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                  {projectName}
                </h1>
                <p className="text-sm text-gray-500 font-medium">
                  Streamline. Optimize. Thrive.
                </p>
                {/* add version here */}
                <p className="text-xs text-gray-400">
                  Version {process.env.NEXT_PUBLIC_APP_VERSION ?? "dev"} ({process.env.NEXT_PUBLIC_ENVIRONMENT ?? "local"})
                </p>
              </div>
              
              {/* Sign In Button and UAT Link */}
              <div className="w-full space-y-2">
                <Button
                  type="button"
                  onClick={initiateLogin}
                  className="w-full bg-pg-blue text-white hover:bg-pg-blue/90 transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-xl font-semibold py-3 text-base rounded-xl"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Authenticating...</span>
                    </div>
                  ) : (
                    'Login via SSO'
                  )}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
        
      </div>
    </div>
  );
}

export default LoginPage;