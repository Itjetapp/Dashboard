import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { 
  Eye, 
  EyeOff, 
  Mail, 
  Lock, 
  Github, 
  Chrome,
  AlertCircle
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from '@/contexts/AuthContext';

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login, loginWithGoogle } = useAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      await login(email, password);
      navigate('/');
    } catch (error: any) {
      setError(error.message || 'Failed to sign in');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    setError('');

    try {
      await loginWithGoogle();
      navigate('/');
    } catch (error: any) {
      setError(error.message || 'Failed to sign in with Google');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
             {/* Left Side - Image */}
       <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
         <img 
           src="/q.jpg" 
           alt="Welcome" 
           className="w-full h-full object-cover"
         />
         <div className="absolute inset-0 bg-black/30" />
         <div className="relative z-10 flex flex-col justify-center items-center text-white p-12">
           <div className="text-center space-y-6">
             <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
               <Chrome className="w-12 h-12 text-white" />
             </div>
             <h1 className="text-4xl font-bold">Welcome Back</h1>
             <p className="text-xl text-white/90 max-w-md">
               Access your dashboard and manage your projects with our powerful tools
             </p>
             <div className="flex items-center justify-center space-x-4 text-sm text-white/80">
               <div className="flex items-center space-x-2">
                 <div className="w-2 h-2 bg-white rounded-full" />
                 <span>Secure Authentication</span>
               </div>
               <div className="flex items-center space-x-2">
                 <div className="w-2 h-2 bg-white rounded-full" />
                 <span>Real-time Updates</span>
               </div>
             </div>
           </div>
         </div>
       </div>

             {/* Right Side - Login Form */}
       <div className="flex-1 flex items-center justify-center p-8 bg-black">
         <div className="w-full max-w-md">
           <Card className="border-0 shadow-2xl bg-gray-900/90 backdrop-blur-sm border border-gray-800">
             <CardHeader className="text-center space-y-2">
               <CardTitle className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                 Sign In
               </CardTitle>
               <CardDescription className="text-gray-400">
                 Welcome back! Please enter your credentials to access your dashboard.
               </CardDescription>
             </CardHeader>
            
            <CardContent className="space-y-6">
              <form onSubmit={handleLogin} className="space-y-4">
                                 <div className="space-y-2">
                   <Label htmlFor="email" className="text-gray-300">Email</Label>
                   <div className="relative">
                     <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
                     <Input
                       id="email"
                       type="email"
                       placeholder="Enter your email"
                       value={email}
                       onChange={(e) => setEmail(e.target.value)}
                       className="pl-10 bg-gray-800 border-gray-700 text-white placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500"
                       required
                     />
                   </div>
                 </div>

                 <div className="space-y-2">
                   <Label htmlFor="password" className="text-gray-300">Password</Label>
                   <div className="relative">
                     <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
                     <Input
                       id="password"
                       type={showPassword ? "text" : "password"}
                       placeholder="Enter your password"
                       value={password}
                       onChange={(e) => setPassword(e.target.value)}
                       className="pl-10 pr-10 bg-gray-800 border-gray-700 text-white placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500"
                       required
                     />
                                         <Button
                       type="button"
                       variant="ghost"
                       size="sm"
                       className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent text-gray-400 hover:text-gray-300"
                       onClick={() => setShowPassword(!showPassword)}
                     >
                       {showPassword ? (
                         <EyeOff className="h-4 w-4" />
                       ) : (
                         <Eye className="h-4 w-4" />
                       )}
                     </Button>
                   </div>
                 </div>

                 {error && (
                   <div className="flex items-center space-x-2 text-sm text-red-400 bg-red-900/20 p-3 rounded-md border border-red-800">
                     <AlertCircle className="h-4 w-4" />
                     <span>{error}</span>
                   </div>
                 )}

                 <div className="flex items-center justify-between">
                   <div className="flex items-center space-x-2">
                     <Checkbox
                       id="remember"
                       checked={rememberMe}
                       onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                       className="border-gray-600 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
                     />
                     <Label htmlFor="remember" className="text-sm text-gray-300">Remember me</Label>
                   </div>
                   <Link to="/forgot-password" className="text-sm text-blue-400 hover:text-blue-300 hover:underline">
                     Forgot password?
                   </Link>
                 </div>

                 <Button 
                   type="submit" 
                   className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg"
                   disabled={isLoading}
                 >
                   {isLoading ? 'Signing in...' : 'Sign In'}
                 </Button>

                                   <Button 
                    type="button" 
                    variant="outline" 
                    className="w-full border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white"
                    onClick={handleGoogleLogin}
                    disabled={isLoading}
                  >
                    <Chrome className="w-4 h-4 mr-2" />
                    Sign in with Google
                  </Button>
              </form>

                             <Separator className="bg-gray-700" />

               <div className="text-center">
                 <p className="text-sm text-gray-400">
                   Don't have an account?{' '}
                   <Link to="/register" className="text-blue-400 hover:text-blue-300 hover:underline font-medium">
                     Sign up
                   </Link>
                 </p>
               </div>

               <div className="text-center space-y-2">
                 <p className="text-xs text-gray-500">Firebase Authentication</p>
                 <div className="text-xs text-gray-400 bg-gray-800 p-3 rounded border border-gray-700">
                   <p>• Email/Password Login</p>
                   <p>• Google Sign-in</p>
                   <p>• Secure Authentication</p>
                 </div>
               </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
} 