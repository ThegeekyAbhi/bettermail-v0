import { SignupForm } from '@/components/auth/SignupForm';
import { SparklesCore } from '@/components/magicui/sparkles';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

export default function SignupModal() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Sign Up</Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl relative max-h-[80vh] p-0 overflow-hidden bg-black border-gray-800">
        <div className="flex h-[80vh] min-w-full flex-col items-center justify-center overflow-hidden rounded-md bg-black relative">
          <SparklesCore
            id="tsparticlesfullpage"
            background="transparent"
            minSize={0.6}
            maxSize={1.4}
            particleDensity={100}
            className="h-full w-full absolute inset-0"
            particleColor="#FFFFFF"
          />
          <div className="relative z-20 mt-16">
            <SignupForm />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
