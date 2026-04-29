export default function TestPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-foreground mb-4">ECG-DigitizeNet</h1>
        <p className="text-muted-foreground mb-6">App is running successfully!</p>
        <a href="/" className="text-primary font-semibold hover:underline">
          Go to home
        </a>
      </div>
    </div>
  );
}
