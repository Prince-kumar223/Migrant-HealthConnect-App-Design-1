import * as React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Phone, Calendar, User } from 'lucide-react';
import { Card } from './ui/card';

interface QRHealthCardProps {
  name: string;
  healthId: string;
  emergencyContact: string;
  dateOfBirth: string;
  bloodGroup?: string;
  photo?: string;
  printable?: boolean;
  /** MongoDB user id – when provided, QR encodes dynamic URL and updates when this changes */
  userId?: string;
}

/** Build absolute URL for public worker profile (used in QR and share link). */
export function getPublicWorkerUrl(userId: string): string {
  const base =
    (typeof import.meta.env.VITE_APP_URL === 'string' && import.meta.env.VITE_APP_URL.trim()) ||
    (typeof window !== 'undefined' ? window.location.origin : '');
  return `${String(base).replace(/\/+$/, '')}/public/${encodeURIComponent(userId)}`;
}

export function QRHealthCard({ 
  name, 
  healthId, 
  emergencyContact, 
  dateOfBirth, 
  bloodGroup = "O+",
  photo,
  printable = false,
  userId,
}: QRHealthCardProps) {
  const userIdStr = userId != null ? String(userId) : '';
  const qrValue = userIdStr ? getPublicWorkerUrl(userIdStr) : '';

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
          <div className="w-28 h-28 bg-white rounded-lg flex items-center justify-center border-2 border-gray-200 p-1.5 shrink-0">
            {userIdStr && qrValue ? (
              <QRCodeSVG value={qrValue} size={printable ? 120 : 96} level="M" includeMargin={false} />
            ) : (
              <div className="w-12 h-12 bg-gray-200 rounded flex items-center justify-center text-gray-500 text-xs text-center">Log in for QR</div>
            )}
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
        
        <div className="text-center pt-2 space-y-1">
          <p className="text-xs text-gray-500">Migrant HealthConnect</p>
          <p className="text-xs text-gray-500">Scan QR for medical records</p>
          {userIdStr && qrValue && (
            <a
              href={qrValue}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-blue-600 hover:underline block mt-1"
            >
              Open profile link
            </a>
          )}
        </div>
      </div>
    </Card>
  );
}