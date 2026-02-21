import * as React from 'react';
import { QrCode, Phone, Calendar, User } from 'lucide-react';
import { Card } from './ui/card';

interface QRHealthCardProps {
  name: string;
  healthId: string;
  emergencyContact: string;
  dateOfBirth: string;
  bloodGroup?: string;
  photo?: string;
  printable?: boolean;
}

export function QRHealthCard({ 
  name, 
  healthId, 
  emergencyContact, 
  dateOfBirth, 
  bloodGroup = "O+",
  photo,
  printable = false 
}: QRHealthCardProps) {
  return (
    <Card className={`${printable ? 'w-96 h-60' : 'w-full max-w-sm'} p-6 bg-gradient-to-br from-blue-50 to-green-50 border-2 border-blue-200 shadow-lg`}>
      <div className="flex flex-col space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {photo ? (
              <img src={photo} alt={name} className="w-12 h-12 rounded-full object-cover border-2 border-blue-300" />
            ) : (
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                <User className="w-6 h-6 text-blue-600" />
              </div>
            )}
            <div>
              <h3 className="font-semibold text-gray-900">{name}</h3>
              <p className="text-sm text-gray-600">ID: {healthId}</p>
            </div>
          </div>
          <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center border-2 border-gray-200">
            <QrCode className="w-12 h-12 text-gray-800" />
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-blue-600" />
            <span className="text-gray-700">DOB: {dateOfBirth}</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-full bg-red-500"></div>
            <span className="text-gray-700">{bloodGroup}</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 pt-2 border-t border-gray-200">
          <Phone className="w-4 h-4 text-green-600" />
          <span className="text-sm text-gray-700">Emergency: {emergencyContact}</span>
        </div>
        
        <div className="text-center pt-2">
          <p className="text-xs text-gray-500">Migrant HealthConnect</p>
          <p className="text-xs text-gray-500">Scan QR for medical records</p>
        </div>
      </div>
    </Card>
  );
}