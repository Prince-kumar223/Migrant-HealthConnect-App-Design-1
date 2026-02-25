import * as React from 'react';
import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { QRHealthCard } from './qr-health-card';
import { 
  User, 
  FileText, 
  Video, 
  Bell, 
  Settings, 
  Calendar,
  Pill,
  Shield,
  Activity,
  Phone,
  Languages,
  QrCode,
  Download,
  Eye,
  Printer
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface WorkerMobileInterfaceProps {
  workerData: {
    name: string;
    healthId: string;
    phone: string;
    dateOfBirth: string;
    bloodGroup: string;
    photo?: string;
    /** MongoDB user id – used for dynamic QR URL */
    id?: string;
  };
}

export function WorkerMobileInterface({ workerData }: WorkerMobileInterfaceProps) {
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [currentScreen, setCurrentScreen] = useState('home');

  const languages = [
    { code: 'en', name: 'English', nativeName: 'English' },
    { code: 'hi', name: 'Hindi', nativeName: 'हिंदी' },
    { code: 'bn', name: 'Bengali', nativeName: 'বাংলা' },
    { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
    { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം' },
    { code: 'or', name: 'Odia', nativeName: 'ଓଡ଼ିଆ' }
  ];

  if (currentScreen === 'onboarding') {
    return (
      <div className="max-w-sm mx-auto bg-white min-h-screen">
        <div className="p-6 text-center">
          <div className="mb-8">
            <div className="w-20 h-20 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <User className="w-10 h-10 text-blue-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Migrant HealthConnect</h1>
            <p className="text-gray-600">Select your preferred language</p>
          </div>

          <div className="space-y-3 mb-8">
            {languages.map((lang) => (
              <Button
                key={lang.code}
                variant={selectedLanguage === lang.code ? "default" : "outline"}
                className="w-full justify-between p-4 h-auto"
                onClick={() => setSelectedLanguage(lang.code)}
              >
                <span>{lang.nativeName}</span>
                <span className="text-sm opacity-75">{lang.name}</span>
              </Button>
            ))}
          </div>

          <div className="mb-6">
            <h3 className="font-semibold mb-3">Your Digital Health Card Preview</h3>
            <QRHealthCard
              name={workerData.name}
              healthId={workerData.healthId}
              emergencyContact={workerData.phone}
              dateOfBirth={workerData.dateOfBirth}
              bloodGroup={workerData.bloodGroup}
              photo={workerData.photo}
              userId={workerData.id != null ? String(workerData.id) : undefined}
            />
          </div>

          <Button 
            onClick={() => setCurrentScreen('home')}
            className="w-full bg-blue-600 hover:bg-blue-700"
          >
            Continue to App
          </Button>
        </div>
      </div>
    );
  }

  if (currentScreen === 'records') {
    return (
      <div className="max-w-sm mx-auto bg-gray-50 min-h-screen">
        <div className="bg-blue-600 text-white p-4">
          <Button 
            variant="ghost" 
            onClick={() => setCurrentScreen('home')}
            className="text-white mb-2 p-0"
          >
            ← Back
          </Button>
          <h1 className="text-xl font-semibold">Health Records</h1>
        </div>

        <Tabs defaultValue="prescriptions" className="p-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="prescriptions" className="text-xs">Scripts</TabsTrigger>
            <TabsTrigger value="vaccinations" className="text-xs">Vaccines</TabsTrigger>
            <TabsTrigger value="reports" className="text-xs">Reports</TabsTrigger>
            <TabsTrigger value="history" className="text-xs">History</TabsTrigger>
          </TabsList>

          <TabsContent value="prescriptions" className="space-y-3 mt-4">
            <Card className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <Pill className="w-5 h-5 text-green-600" />
                  <span className="font-medium">Dr. Kumar - City Hospital</span>
                </div>
                <Badge variant="secondary">Active</Badge>
              </div>
              <p className="text-sm text-gray-600 mb-2">Prescribed: March 15, 2024</p>
              <div className="text-sm space-y-1">
                <p>• Paracetamol 500mg - Twice daily</p>
                <p>• Amoxicillin 250mg - Thrice daily</p>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="vaccinations" className="space-y-3 mt-4">
            <Card className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <Shield className="w-5 h-5 text-blue-600" />
                  <span className="font-medium">COVID-19 Vaccine</span>
                </div>
                <Badge className="bg-green-100 text-green-800">Complete</Badge>
              </div>
              <p className="text-sm text-gray-600">Both doses completed</p>
              <p className="text-xs text-gray-500">Last dose: Feb 20, 2024</p>
            </Card>
          </TabsContent>

          <TabsContent value="reports" className="space-y-3 mt-4">
            <Card className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <FileText className="w-5 h-5 text-orange-600" />
                  <span className="font-medium">Blood Test Report</span>
                </div>
                <Button size="sm" variant="outline">
                  <Eye className="w-3 h-3 mr-1" />
                  View
                </Button>
              </div>
              <p className="text-sm text-gray-600">Date: March 10, 2024</p>
              <p className="text-xs text-gray-500">All parameters normal</p>
            </Card>
          </TabsContent>

          <TabsContent value="history" className="space-y-3 mt-4">
            <Card className="p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Activity className="w-5 h-5 text-red-600" />
                <span className="font-medium">Fever Treatment</span>
              </div>
              <p className="text-sm text-gray-600">Dr. Sharma - March 12, 2024</p>
              <p className="text-xs text-gray-500">Treatment completed successfully</p>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    );
  }

  if (currentScreen === 'telemedicine') {
    return (
      <div className="max-w-sm mx-auto bg-gray-50 min-h-screen">
        <div className="bg-blue-600 text-white p-4">
          <Button 
            variant="ghost" 
            onClick={() => setCurrentScreen('home')}
            className="text-white mb-2 p-0"
          >
            ← Back
          </Button>
          <h1 className="text-xl font-semibold">Video Consultation</h1>
        </div>

        <div className="p-4 space-y-4">
          <Card className="aspect-video bg-gray-900 rounded-lg overflow-hidden relative">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1542868727-a1fc9a8a0ab8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwbWVkaWNhbCUyMGhvc3BpdGFsfGVufDF8fHx8MTc1NzA5MDcwMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Doctor video call"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-4 left-4 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-sm">
              Dr. Priya Sharma - Cardiologist
            </div>
            <div className="absolute top-4 right-4 w-20 h-16 bg-gray-800 rounded border border-gray-600">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1542795126-6f5c1755a428?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtaWdyYW50JTIwd29ya2VyJTIwY29uc3RydWN0aW9ufGVufDF8fHx8MTc1NzA5MDcwNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Patient"
                className="w-full h-full object-cover rounded"
              />
            </div>
          </Card>

          <Card className="p-4 h-64 flex flex-col">
            <h3 className="font-medium mb-3">Chat (हिंदी/English)</h3>
            <div className="flex-1 overflow-y-auto space-y-2 mb-3">
              <div className="bg-blue-100 p-2 rounded-lg text-sm">
                <strong>Doctor:</strong> How are you feeling today? आज आपकी तबीयत कैसी है?
              </div>
              <div className="bg-gray-100 p-2 rounded-lg text-sm text-right">
                <strong>You:</strong> Better than yesterday. कल से बेहतर।
              </div>
            </div>
            <div className="flex space-x-2">
              <input 
                type="text" 
                placeholder="Type message / संदेश टाइप करें"
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
              />
              <Button size="sm" className="px-3">
                <Phone className="w-4 h-4" />
              </Button>
            </div>
          </Card>

          <div className="flex justify-center space-x-4">
            <Button className="bg-red-600 hover:bg-red-700 px-8">
              End Call
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const handlePrint = () => window.print();

  return (
    <div className="max-w-sm mx-auto bg-gray-50 min-h-screen">
      {/* Header - hidden when printing */}
      <div className="bg-blue-600 text-white p-4 no-print">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-semibold">HealthConnect</h1>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" className="text-white">
              <Languages className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" className="text-white">
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Profile Card - only this section prints */}
      <div className="p-4 print-area">
        <QRHealthCard
          name={workerData.name}
          healthId={workerData.healthId}
          emergencyContact={workerData.phone}
          dateOfBirth={workerData.dateOfBirth}
          bloodGroup={workerData.bloodGroup}
          photo={workerData.photo}
          userId={workerData.id != null ? String(workerData.id) : undefined}
        />
        <Button
          variant="outline"
          size="sm"
          className="w-full mt-3 no-print bg-white border-blue-300 text-blue-700 hover:bg-blue-50"
          onClick={handlePrint}
        >
          <Printer className="w-4 h-4 mr-2" />
          Print health card
        </Button>
      </div>

      {/* Quick Actions - hidden when printing */}
      <div className="p-4 space-y-4 no-print">
        <h2 className="font-semibold text-gray-900">Quick Actions</h2>
        
        <div className="grid grid-cols-2 gap-3">
          <Button 
            variant="outline" 
            className="h-20 flex-col space-y-2"
            onClick={() => setCurrentScreen('records')}
          >
            <FileText className="w-6 h-6 text-blue-600" />
            <span className="text-sm">My Records</span>
          </Button>
          
          <Button 
            variant="outline" 
            className="h-20 flex-col space-y-2"
            onClick={() => setCurrentScreen('telemedicine')}
          >
            <Video className="w-6 h-6 text-green-600" />
            <span className="text-sm">Consult Doctor</span>
          </Button>
          
          <Button variant="outline" className="h-20 flex-col space-y-2">
            <Bell className="w-6 h-6 text-orange-600" />
            <span className="text-sm">Alerts</span>
            <Badge className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full p-0 flex items-center justify-center">
              2
            </Badge>
          </Button>
          
          <Button variant="outline" className="h-20 flex-col space-y-2">
            <QrCode className="w-6 h-6 text-purple-600" />
            <span className="text-sm">Scan QR</span>
          </Button>
        </div>

        {/* Recent Activity */}
        <div className="space-y-3">
          <h3 className="font-medium text-gray-900">Recent Activity</h3>
          
          <Card className="p-3">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <Calendar className="w-4 h-4 text-green-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">Vaccination due reminder</p>
                <p className="text-xs text-gray-500">COVID-19 booster shot - March 20</p>
              </div>
            </div>
          </Card>
          
          <Card className="p-3">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <Pill className="w-4 h-4 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">Medication reminder</p>
                <p className="text-xs text-gray-500">Take evening dose at 8 PM</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
