import * as React from 'react';
import { useState, useCallback, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { clearAuthToken, setOnUnauthorized } from './api';
import { Card } from './components/ui/card';
import { Button } from './components/ui/button';
import { Badge } from './components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { WorkerMobileInterface } from './components/worker-mobile-interface';
import { DoctorDashboard } from './components/doctor-dashboard';
import { GovernmentDashboard } from './components/government-dashboard';
import { HospitalDashboard } from './components/hospital-dashboard';
import { MultilingualChatbot } from './components/multilingual-chatbot';
import { AuthSystem } from './components/auth-system';
import { PublicWorker } from './pages/PublicWorker';
import { AuthContext } from './contexts/AuthContext';
import MigrantHealthConnectFooter from './contexts/MigrantHealthConnectFooter';



import {
  Smartphone,
  Monitor,
  BarChart3,
  Heart,
  Users,
  Activity,
  Shield,
  Globe,
  LogIn,
  Building2
} from 'lucide-react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';

function MainApp() {
  const [currentInterface, setCurrentInterface] = useState('overview');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<any | null>(null);

  // Worker data from current user – updates when profile/login changes (QR and DOB stay in sync)
  const sampleWorker = {
    name: currentUser?.name || 'Rajesh Kumar',
    healthId: currentUser?.healthId || 'MHC001234',
    phone: currentUser?.phone || '+91-9876543210',
    dateOfBirth: currentUser?.dateOfBirth || '15/05/1996',
    bloodGroup: currentUser?.bloodGroup || 'B+',
    photo: currentUser?.photo || 'https://images.unsplash.com/photo-1542795126-6f5c1755a428?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtaWdyYW50JTIwd29ya2VyJTIwY29uc3RydWN0aW9ufGVufDF8fHx8MTc1NzA5MDcwNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    id: currentUser?.id != null ? String(currentUser.id) : currentUser?._id != null ? String(currentUser._id) : undefined,
  };

  const handleLogin = (userType: string, userData: any) => {
    setCurrentUser(userData);
    setIsAuthenticated(true);
    setCurrentInterface(userType);
  };

  const handleLogout = useCallback(() => {
    clearAuthToken();
    setCurrentUser(null);
    setIsAuthenticated(false);
    setCurrentInterface('overview');
  }, []);

  useEffect(() => {
    setOnUnauthorized(handleLogout);
    return () => setOnUnauthorized(null);
  }, [handleLogout]);

  // Show authentication system if not authenticated and trying to access protected interfaces
  if (!isAuthenticated && (currentInterface === 'worker' || currentInterface === 'doctor' || currentInterface === 'hospital')) {
    return <AuthSystem onLogin={handleLogin} onBack={() => setCurrentInterface('overview')} />;
  }

  // Show auth system if explicitly navigating to auth
  if (currentInterface === 'auth') {
    return <AuthSystem onLogin={handleLogin} onBack={() => setCurrentInterface('overview')} />;
  }

  if (currentInterface === 'worker') {
    return (
      <div className="relative">
        <WorkerMobileInterface workerData={sampleWorker} />
        <MultilingualChatbot />
        <div className="fixed top-4 right-4 z-50 flex gap-2 no-print">
          <Button
            onClick={handleLogout}
            variant="outline"
            size="sm"
            className="bg-white shadow-lg"
          >
            Logout
          </Button>
          <Button
            onClick={() => setCurrentInterface('overview')}
            variant="outline"
            size="sm"
            className="bg-white shadow-lg"
          >
            ← Back to Overview
          </Button>
        </div>
      </div>
    );
  }

  if (currentInterface === 'doctor') {
    return (
      <div className="relative">
        <DoctorDashboard />
        <MultilingualChatbot />
        <div className="fixed top-4 right-4 z-40 flex gap-2">
          <Button
            onClick={handleLogout}
            variant="outline"
            size="sm"
            className="bg-white shadow-lg"
          >
            Logout
          </Button>
          <Button
            onClick={() => setCurrentInterface('overview')}
            variant="outline"
            size="sm"
            className="bg-white shadow-lg"
          >
            ← Back to Overview
          </Button>
        </div>
      </div>
    );
  }

  if (currentInterface === 'government') {
    return (
      <div className="relative">
        <GovernmentDashboard />
        <div className="fixed top-4 right-4 z-50 flex gap-2">
          <Button
            onClick={handleLogout}
            variant="outline"
            size="sm"
            className="bg-white text-gray-900 shadow-lg"
          >
            Logout
          </Button>
          <Button
            onClick={() => setCurrentInterface('overview')}
            variant="outline"
            size="sm"
            className="bg-white text-gray-900 shadow-lg"
          >
            ← Back to Overview
          </Button>
        </div>
      </div>
    );
  }

  if (currentInterface === 'hospital') {
    return (
      <AuthContext.Provider value={{ user: currentUser, logout: handleLogout }}>
        <HospitalDashboard />
        <MultilingualChatbot />
      </AuthContext.Provider>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Migrant HealthConnect</h1>
                <p className="text-gray-600">Digital Health Record System</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Badge className="bg-green-100 text-green-800">System Online</Badge>
              <Badge className="bg-blue-100 text-blue-800">424K+ Workers Registered</Badge>
              {isAuthenticated && currentUser && (
                <div className="flex items-center space-x-2">
                  <Badge className="bg-purple-100 text-purple-800">
                    Welcome, {currentUser.name}
                  </Badge>
                  <Button
                    onClick={handleLogout}
                    variant="outline"
                    size="sm"
                  >
                    Logout
                  </Button>
                </div>
              )}
              {!isAuthenticated && (
                <Button
                  onClick={() => setCurrentInterface('auth')}
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2"
                >
                  <LogIn className="w-4 h-4" />
                  Login / Register
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Comprehensive Healthcare for Migrant Workers
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A unified digital platform providing healthcare access, medical records management,
            and health monitoring for migrant workers across India with multilingual support.
          </p>
        </div>

        {/* Key Features */}
        <div className="grid grid-cols-4 gap-6 mb-12">
          <Card className="p-6 text-center hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <Shield className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="font-semibold mb-2">Digital Health ID</h3>
            <p className="text-sm text-gray-600">Secure QR-based health cards with complete medical history</p>
          </Card>

          <Card className="p-6 text-center hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <Activity className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="font-semibold mb-2">Telemedicine</h3>
            <p className="text-sm text-gray-600">Remote consultations with multilingual support</p>
          </Card>

          <Card className="p-6 text-center hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-orange-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="font-semibold mb-2">AI Analytics</h3>
            <p className="text-sm text-gray-600">Predictive health insights and outbreak detection</p>
          </Card>

          <Card className="p-6 text-center hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-purple-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <Globe className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="font-semibold mb-2">Multilingual</h3>
            <p className="text-sm text-gray-600">Support for Hindi, Bengali, Tamil, Malayalam, Odia</p>
          </Card>
        </div>

        {/* Interface Showcase */}
        <div className="space-y-8">
          <h3 className="text-2xl font-bold text-center text-gray-900">System Interfaces</h3>

          <div className="grid grid-cols-3 gap-8">
            {/* Worker Mobile App */}
            <Card className="p-6 hover:shadow-xl transition-shadow cursor-pointer group">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                  <Smartphone className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-semibold">Worker Mobile App</h4>
                  <p className="text-sm text-gray-600">Flutter/React Native UI</p>
                </div>
              </div>

              <div className="aspect-[9/16] bg-gray-100 rounded-lg overflow-hidden mb-4 relative">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1542795126-6f5c1755a428?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtaWdyYW50JTIwd29ya2VyJTIwY29uc3RydWN0aW9ufGVufDF8fHx8MTc1NzA5MDcwNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Worker using mobile app"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-blue-600 bg-opacity-90 flex items-center justify-center">
                  <div className="text-center text-white">
                    <Smartphone className="w-12 h-12 mx-auto mb-2" />
                    <p className="font-medium">Mobile Interface</p>
                  </div>
                </div>
              </div>

              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Digital Health Card with QR Code</li>
                <li>• Multilingual Support (5 Languages)</li>
                <li>• Health Records & Prescriptions</li>
                <li>• Video Consultation</li>
                <li>• Vaccination Tracking</li>
              </ul>

              <Button
                className="w-full mt-4 bg-blue-600 hover:bg-blue-700 group-hover:shadow-lg transition-all"
                onClick={() => setCurrentInterface('worker')}
              >
                {isAuthenticated && currentUser?.userType === 'worker' ? 'Go to Dashboard' : 'Login as Worker'}
              </Button>
            </Card>

            {/* Doctor Dashboard */}
            <Card className="p-6 hover:shadow-xl transition-shadow cursor-pointer group">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center group-hover:bg-green-200 transition-colors">
                  <Monitor className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <h4 className="font-semibold">Doctor Web Dashboard</h4>
                  <p className="text-sm text-gray-600">Desktop Interface (1440px)</p>
                </div>
              </div>

              <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden mb-4 relative">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1542868727-a1fc9a8a0ab8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwbWVkaWNhbCUyMGhvc3BpdGFsfGVufDF8fHx8MTc1NzA5MDcwMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Doctor using dashboard"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-green-600 bg-opacity-90 flex items-center justify-center">
                  <div className="text-center text-white">
                    <Monitor className="w-12 h-12 mx-auto mb-2" />
                    <p className="font-medium">Doctor Dashboard</p>
                  </div>
                </div>
              </div>

              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Patient Lookup with QR Scan</li>
                <li>• Medical Records Management</li>
                <li>• Prescription & Report Upload</li>
                <li>• Consent Management</li>
                <li>• Analytics & Insights</li>
              </ul>

              <Button
                className="w-full mt-4 bg-green-600 hover:bg-green-700 group-hover:shadow-lg transition-all"
                onClick={() => setCurrentInterface('doctor')}
              >
                {isAuthenticated && currentUser?.userType === 'doctor' ? 'Go to Dashboard' : 'Login as Doctor'}
              </Button>
            </Card>

            {/* Government Dashboard */}
            <Card className="p-6 hover:shadow-xl transition-shadow cursor-pointer group">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center group-hover:bg-purple-200 transition-colors">
                  <BarChart3 className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <h4 className="font-semibold">Government Analytics</h4>
                  <p className="text-sm text-gray-600">Dark Mode Analytics</p>
                </div>
              </div>

              <div className="aspect-video bg-gray-900 rounded-lg overflow-hidden mb-4 relative">
                <div className="absolute inset-0 bg-purple-600 bg-opacity-90 flex items-center justify-center">
                  <div className="text-center text-white">
                    <BarChart3 className="w-12 h-12 mx-auto mb-2" />
                    <p className="font-medium">Analytics Portal</p>
                  </div>
                </div>
              </div>

              <ul className="text-sm text-gray-600 space-y-2">
                <li>• India Heatmap with Disease Clusters</li>
                <li>• AI Predictive Health Alerts</li>
                <li>• State/District Analytics</li>
                <li>• Vaccination Coverage Reports</li>
                <li>• Real-time Health Monitoring</li>
              </ul>

              <Button
                className="w-full mt-4 bg-purple-600 hover:bg-purple-700 group-hover:shadow-lg transition-all"
                onClick={() => setCurrentInterface('government')}
              >
                {isAuthenticated && currentUser?.userType === 'hospital' ? 'Go to Portal' : 'Government Access'}
              </Button>
            </Card>
          </div>
        </div>

        {/* Statistics */}
        <div className="mt-16 bg-white rounded-xl shadow-lg p-8">
          <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">System Impact</h3>
          <div className="grid grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">424K+</div>
              <div className="text-gray-600">Registered Workers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">85%</div>
              <div className="text-gray-600">Health Coverage</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600 mb-2">1.2M+</div>
              <div className="text-gray-600">Medical Records</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">28</div>
              <div className="text-gray-600">States Covered</div>
            </div>
          </div>
        </div>
      </div>

      <MigrantHealthConnectFooter />
      {/* Multilingual Chatbot */}
      <MultilingualChatbot />


    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/public/:id" element={<PublicWorker />} />
        <Route path="*" element={<MainApp />} />
      </Routes>
    </BrowserRouter>
  );
}