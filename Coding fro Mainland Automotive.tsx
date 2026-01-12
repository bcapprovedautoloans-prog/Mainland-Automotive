import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const vehicleTypes = ["Van", "Truck", "SUV", "Car"];
const budgetRanges = ["$5,000 - $15,000", "$15,000 - $25,000", "$25,000 - $40,000", "$40,000+"];
const creditRanges = ["Excellent (750+)", "Good (700-749)", "Fair (650-699)", "Poor (below 650)", "Not sure"];

const Apply = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const initialVehicle = searchParams.get("vehicle") || "";
  
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    vehicleType: initialVehicle,
    budget: "",
    creditScore: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });

  const handleSelect = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const nextStep = () => {
    if (step < 4) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
    else navigate("/");
  };

  const canProceed = () => {
    switch (step) {
      case 1: return formData.vehicleType !== "";
      case 2: return formData.budget !== "";
      case 3: return formData.creditScore !== "";
      case 4: return formData.firstName && formData.lastName && formData.email && formData.phone;
      default: return false;
    }
  };

  const handleSubmit = () => {
    console.log("Application submitted:", formData);
    setStep(5);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1 py-8 md:py-16">
        <div className="container max-w-2xl">
          {/* Progress Bar */}
          {step < 5 && (
            <div className="mb-8">
              <div className="flex justify-between mb-2">
                {[1, 2, 3, 4].map((s) => (
                  <div 
                    key={s}
                    className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium transition-colors ${
                      s < step 
                        ? "bg-primary text-primary-foreground" 
                        : s === step 
                          ? "bg-primary text-primary-foreground" 
                          : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {s < step ? <Check className="h-4 w-4" /> : s}
                  </div>
                ))}
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary transition-all duration-300"
                  style={{ width: `${((step - 1) / 3) * 100}%` }}
                />
              </div>
            </div>
          )}

          {/* Step 1: Vehicle Type */}
          {step === 1 && (
            <div className="animate-fade-in">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                What type of vehicle are you looking for?
              </h1>
              <p className="text-muted-foreground mb-8">Select the vehicle type that best fits your needs</p>
              
              <div className="grid grid-cols-2 gap-4">
                {vehicleTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => handleSelect("vehicleType", type)}
                    className={`p-6 rounded-xl border-2 transition-all text-left ${
                      formData.vehicleType === type
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <span className="text-lg font-semibold">{type}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Budget */}
          {step === 2 && (
            <div className="animate-fade-in">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                What's your budget?
              </h1>
              <p className="text-muted-foreground mb-8">This helps us find the right options for you</p>
              
              <div className="grid gap-4">
                {budgetRanges.map((range) => (
                  <button
                    key={range}
                    onClick={() => handleSelect("budget", range)}
                    className={`p-5 rounded-xl border-2 transition-all text-left ${
                      formData.budget === range
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <span className="text-lg font-semibold">{range}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Credit Score */}
          {step === 3 && (
            <div className="animate-fade-in">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                What's your credit score range?
              </h1>
              <p className="text-muted-foreground mb-8">Don't worry, this won't affect your credit</p>
              
              <div className="grid gap-4">
                {creditRanges.map((range) => (
                  <button
                    key={range}
                    onClick={() => handleSelect("creditScore", range)}
                    className={`p-5 rounded-xl border-2 transition-all text-left ${
                      formData.creditScore === range
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <span className="text-lg font-semibold">{range}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Contact Info */}
          {step === 4 && (
            <div className="animate-fade-in">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                Almost done! Tell us about yourself
              </h1>
              <p className="text-muted-foreground mb-8">We'll use this to get in touch with your options</p>
              
              <div className="grid gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">First Name</label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="w-full p-4 rounded-xl border-2 border-border focus:border-primary focus:outline-none transition-colors"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Last Name</label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="w-full p-4 rounded-xl border-2 border-border focus:border-primary focus:outline-none transition-colors"
                      placeholder="Doe"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full p-4 rounded-xl border-2 border-border focus:border-primary focus:outline-none transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full p-4 rounded-xl border-2 border-border focus:border-primary focus:outline-none transition-colors"
                    placeholder="(555) 123-4567"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Success */}
          {step === 5 && (
            <div className="animate-fade-in text-center py-12">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="h-10 w-10 text-green-600" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Application Submitted!
              </h1>
              <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                Thank you for your application. One of our financing specialists will contact you within 24 hours.
              </p>
              <button
                onClick={() => navigate("/")}
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-semibold hover:bg-primary/90 transition-colors"
              >
                Back to Home
              </button>
            </div>
          )}

          {/* Navigation Buttons */}
          {step < 5 && (
            <div className="flex justify-between mt-8">
              <button
                onClick={prevStep}
                className="flex items-center gap-2 px-6 py-3 rounded-full border border-border hover:bg-muted transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </button>
              
              {step < 4 ? (
                <button
                  onClick={nextStep}
                  disabled={!canProceed()}
                  className={`flex items-center gap-2 px-8 py-3 rounded-full font-semibold transition-colors ${
                    canProceed()
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : "bg-muted text-muted-foreground cursor-not-allowed"
                  }`}
                >
                  Continue
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={!canProceed()}
                  className={`flex items-center gap-2 px-8 py-3 rounded-full font-semibold transition-colors ${
                    canProceed()
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : "bg-muted text-muted-foreground cursor-not-allowed"
                  }`}
                >
                  Submit Application
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Apply;
