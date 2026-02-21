import * as React from 'react';
import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getPublicWorker } from '../api';
import { Card } from '../components/ui/card';
import { User, Calendar, Phone, AlertCircle } from 'lucide-react';

interface WorkerData {
  _id: string;
  name: string;
  dateOfBirth?: string;
  bloodGroup?: string;
  emergencyContact?: string;
  mobile?: string;
  healthId?: string;
}

export function PublicWorker() {
  const { id } = useParams<{ id: string }>();
  const [worker, setWorker] = useState<WorkerData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setError('Invalid link');
      setLoading(false);
      return;
    }
    let cancelled = false;
    getPublicWorker(id)
      .then((data) => {
        if (!cancelled) {
          setWorker(data);
          setError(null);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          const msg = err.response?.status === 404
            ? 'User not found'
            : err.response?.data?.error || err.message || 'Failed to load profile';
          setError(msg);
          setWorker(null);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="p-8 text-center max-w-sm w-full">
          <p className="text-gray-600">Loading...</p>
        </Card>
      </div>
    );
  }

  if (error || !worker) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="p-8 text-center max-w-sm w-full border-red-200">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Unable to load profile</h2>
          <p className="text-gray-600">{error || 'User not found'}</p>
        </Card>
      </div>
    );
  }

  const emergencyContact = worker.emergencyContact || worker.mobile || '—';

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <Card className="p-6 max-w-sm w-full bg-white shadow-lg">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center">
            <User className="w-7 h-7 text-blue-600" />
          </div>
          <div>
            <h1 className="text-xl font-semibold text-gray-900">{worker.name}</h1>
            {worker.healthId && (
              <p className="text-sm text-gray-500">ID: {worker.healthId}</p>
            )}
          </div>
        </div>
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-gray-700">
            <Calendar className="w-5 h-5 text-blue-600 shrink-0" />
            <span>DOB: {worker.dateOfBirth || '—'}</span>
          </div>
          <div className="flex items-center gap-3 text-gray-700">
            <span className="w-5 h-5 rounded-full bg-red-500 shrink-0 inline-block" />
            <span>Blood group: {worker.bloodGroup || '—'}</span>
          </div>
          <div className="flex items-center gap-3 text-gray-700">
            <Phone className="w-5 h-5 text-green-600 shrink-0" />
            <span>Emergency contact: {emergencyContact}</span>
          </div>
        </div>
        <p className="text-xs text-gray-400 mt-6 text-center">Migrant HealthConnect – Public profile</p>
      </Card>
    </div>
  );
}
