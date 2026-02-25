import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import {
    Building2, Users, Bed, Activity, Calendar, ClipboardList,
    UserPlus, ArrowRight, TrendingUp, Search, Shield, X,
    Phone, Mail, MapPin, CheckCircle, Clock, AlertCircle,
    Stethoscope, FileText, ChevronRight, Edit, Trash2, Plus
} from 'lucide-react';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, BarChart, Bar } from 'recharts';

// ─── Mock Data ────────────────────────────────────────────────────────────────

const patientArrivalData = [
    { day: 'Mon', count: 45 }, { day: 'Tue', count: 52 }, { day: 'Wed', count: 38 },
    { day: 'Thu', count: 65 }, { day: 'Fri', count: 48 }, { day: 'Sat', count: 32 }, { day: 'Sun', count: 28 },
];
const monthlyData = [
    { month: 'Jan', count: 320 }, { month: 'Feb', count: 410 }, { month: 'Mar', count: 380 },
    { month: 'Apr', count: 490 }, { month: 'May', count: 430 }, { month: 'Jun', count: 520 },
];

const initialResourceData = [
    { name: 'ICU Beds', used: 12, total: 15 },
    { name: 'Ventilators', used: 8, total: 20 },
    { name: 'Doctors', used: 24, total: 30 },
    { name: 'Nurses', used: 85, total: 100 },
];

const initialStaff = [
    { id: 1, name: 'Dr. Ananya Mehta', role: 'Senior Surgeon', dept: 'Surgery', status: 'On Duty', phone: '+91-9876543210', email: 'ananya@hospital.in', shift: 'Morning' },
    { id: 2, name: 'Dr. Ravi Shankar', role: 'Cardiologist', dept: 'Cardiology', status: 'On Duty', phone: '+91-9876543211', email: 'ravi@hospital.in', shift: 'Morning' },
    { id: 3, name: 'Nurse Priya Das', role: 'Head Nurse', dept: 'ICU', status: 'On Duty', phone: '+91-9876543212', email: 'priya@hospital.in', shift: 'Night' },
    { id: 4, name: 'Dr. Suresh Kumar', role: 'Pediatrician', dept: 'Pediatrics', status: 'Off Duty', phone: '+91-9876543213', email: 'suresh@hospital.in', shift: 'Evening' },
    { id: 5, name: 'Nurse Kavitha R', role: 'Staff Nurse', dept: 'General Ward', status: 'On Duty', phone: '+91-9876543214', email: 'kavitha@hospital.in', shift: 'Morning' },
    { id: 6, name: 'Dr. Fatima Sheikh', role: 'Neurologist', dept: 'Neurology', status: 'On Leave', phone: '+91-9876543215', email: 'fatima@hospital.in', shift: 'Morning' },
];

const initialBeds = [
    { id: 'ICU-01', ward: 'ICU', floor: '3rd', status: 'Occupied', patient: 'Rajesh Kumar', since: '2024-03-13' },
    { id: 'ICU-02', ward: 'ICU', floor: '3rd', status: 'Occupied', patient: 'Sunita Devi', since: '2024-03-14' },
    { id: 'ICU-03', ward: 'ICU', floor: '3rd', status: 'Available', patient: null, since: null },
    { id: 'GW-01', ward: 'General Ward', floor: '1st', status: 'Occupied', patient: 'Mohammed Ali', since: '2024-03-12' },
    { id: 'GW-02', ward: 'General Ward', floor: '1st', status: 'Available', patient: null, since: null },
    { id: 'GW-03', ward: 'General Ward', floor: '1st', status: 'Maintenance', patient: null, since: null },
    { id: 'PED-01', ward: 'Pediatrics', floor: '2nd', status: 'Occupied', patient: 'Arjun (Minor)', since: '2024-03-15' },
    { id: 'PED-02', ward: 'Pediatrics', floor: '2nd', status: 'Available', patient: null, since: null },
    { id: 'CARD-01', ward: 'Cardiology', floor: '4th', status: 'Occupied', patient: 'Lakshmi Bai', since: '2024-03-11' },
    { id: 'CARD-02', ward: 'Cardiology', floor: '4th', status: 'Available', patient: null, since: null },
];

const initialPatients = [
    { id: 'MHC001234', name: 'Rajesh Kumar', age: 28, gender: 'Male', condition: 'Fever, Cough', ward: 'ICU', admittedOn: '2024-03-13', status: 'Critical', doctor: 'Dr. Ananya Mehta', phone: '+91-9876543210', bloodGroup: 'B+' },
    { id: 'MHC001235', name: 'Priya Sharma', age: 24, gender: 'Female', condition: 'Vaccination', ward: 'OPD', admittedOn: '2024-03-14', status: 'Stable', doctor: 'Dr. Suresh Kumar', phone: '+91-9876543211', bloodGroup: 'O+' },
    { id: 'MHC001236', name: 'Mohammed Ali', age: 32, gender: 'Male', condition: 'Chest Pain', ward: 'Cardiology', admittedOn: '2024-03-12', status: 'Stable', doctor: 'Dr. Ravi Shankar', phone: '+91-9876543212', bloodGroup: 'A+' },
    { id: 'MHC001237', name: 'Sunita Devi', age: 45, gender: 'Female', condition: 'Post-Surgery Care', ward: 'ICU', admittedOn: '2024-03-14', status: 'Recovering', doctor: 'Dr. Ananya Mehta', phone: '+91-9876543213', bloodGroup: 'AB-' },
    { id: 'MHC001238', name: 'Arjun (Minor)', age: 8, gender: 'Male', condition: 'Typhoid', ward: 'Pediatrics', admittedOn: '2024-03-15', status: 'Stable', doctor: 'Dr. Suresh Kumar', phone: '+91-9876543214', bloodGroup: 'O-' },
];

const initialAppointments = [
    { id: 1, patient: 'Deepa Nair', doctor: 'Dr. Ravi Shankar', dept: 'Cardiology', date: '2024-03-18', time: '10:00 AM', status: 'Confirmed', type: 'Follow-up' },
    { id: 2, patient: 'Arun Patel', doctor: 'Dr. Ananya Mehta', dept: 'Surgery', date: '2024-03-18', time: '11:30 AM', status: 'Pending', type: 'Consultation' },
    { id: 3, patient: 'Meera Iyer', doctor: 'Dr. Suresh Kumar', dept: 'Pediatrics', date: '2024-03-19', time: '09:00 AM', status: 'Confirmed', type: 'Check-up' },
    { id: 4, patient: 'Vijay Singh', doctor: 'Dr. Fatima Sheikh', dept: 'Neurology', date: '2024-03-19', time: '02:00 PM', status: 'Cancelled', type: 'Consultation' },
    { id: 5, patient: 'Rekha Joshi', doctor: 'Dr. Ravi Shankar', dept: 'Cardiology', date: '2024-03-20', time: '03:30 PM', status: 'Confirmed', type: 'Follow-up' },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between p-6 border-b">
                    <h2 className="text-lg font-bold text-gray-800">{title}</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
                </div>
                <div className="p-6">{children}</div>
            </div>
        </div>
    );
}

// ─── Views ────────────────────────────────────────────────────────────────────

function StaffDirectory() {
    const [staff, setStaff] = useState(initialStaff);
    const [search, setSearch] = useState('');
    const [showAdd, setShowAdd] = useState(false);
    const [form, setForm] = useState({ name: '', role: '', dept: '', phone: '', email: '', shift: 'Morning' });

    const filtered = staff.filter(s =>
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.dept.toLowerCase().includes(search.toLowerCase())
    );

    const handleAdd = () => {
        if (!form.name || !form.role) return;
        setStaff([...staff, { id: Date.now(), ...form, status: 'On Duty' }]);
        setForm({ name: '', role: '', dept: '', phone: '', email: '', shift: 'Morning' });
        setShowAdd(false);
    };

    const handleDelete = (id: number) => setStaff(staff.filter(s => s.id !== id));

    const statusColor = (s: string) => s === 'On Duty' ? 'bg-green-100 text-green-700' : s === 'Off Duty' ? 'bg-gray-100 text-gray-600' : 'bg-yellow-100 text-yellow-700';

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-800">Staff Directory</h2>
                <Button onClick={() => setShowAdd(true)} className="bg-blue-600 hover:bg-blue-700">
                    <Plus className="w-4 h-4 mr-2" /> Add Staff
                </Button>
            </div>
            <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name or department..."
                    className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div className="grid gap-4">
                {filtered.map(s => (
                    <Card key={s.id} className="p-5">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                                    <Stethoscope className="w-5 h-5 text-blue-600" />
                                </div>
                                <div>
                                    <p className="font-semibold text-gray-800">{s.name}</p>
                                    <p className="text-sm text-gray-500">{s.role} · {s.dept}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <Badge className={`${statusColor(s.status)} border-none`}>{s.status}</Badge>
                                <span className="text-xs text-gray-400 hidden md:block">{s.shift} Shift</span>
                                <button onClick={() => handleDelete(s.id)} className="text-gray-300 hover:text-red-500 transition-colors">
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                        <div className="mt-3 pt-3 border-t flex gap-6 text-sm text-gray-500">
                            <span className="flex items-center gap-1"><Phone className="w-3 h-3" />{s.phone}</span>
                            <span className="flex items-center gap-1"><Mail className="w-3 h-3" />{s.email}</span>
                        </div>
                    </Card>
                ))}
            </div>

            {showAdd && (
                <Modal title="Add New Staff" onClose={() => setShowAdd(false)}>
                    <div className="space-y-4">
                        {[['Full Name', 'name'], ['Role / Designation', 'role'], ['Department', 'dept'], ['Phone', 'phone'], ['Email', 'email']].map(([label, key]) => (
                            <div key={key}>
                                <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
                                <input value={(form as any)[key]} onChange={e => setForm({ ...form, [key]: e.target.value })}
                                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500" />
                            </div>
                        ))}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Shift</label>
                            <select value={form.shift} onChange={e => setForm({ ...form, shift: e.target.value })}
                                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500">
                                <option>Morning</option><option>Evening</option><option>Night</option>
                            </select>
                        </div>
                        <div className="flex gap-3 pt-2">
                            <Button variant="outline" className="flex-1" onClick={() => setShowAdd(false)}>Cancel</Button>
                            <Button className="flex-1 bg-blue-600 hover:bg-blue-700" onClick={handleAdd}>Add Staff</Button>
                        </div>
                    </div>
                </Modal>
            )}
        </div>
    );
}

function BedManagement() {
    const [beds, setBeds] = useState(initialBeds);
    const [filter, setFilter] = useState('All');
    const wards = ['All', ...Array.from(new Set(beds.map(b => b.ward)))];

    const filtered = filter === 'All' ? beds : beds.filter(b => b.ward === filter);

    const statusIcon = (s: string) => s === 'Occupied'
        ? <AlertCircle className="w-4 h-4 text-red-500" />
        : s === 'Available'
            ? <CheckCircle className="w-4 h-4 text-green-500" />
            : <Clock className="w-4 h-4 text-yellow-500" />;

    const statusColor = (s: string) => s === 'Occupied' ? 'bg-red-50 border-red-200' : s === 'Available' ? 'bg-green-50 border-green-200' : 'bg-yellow-50 border-yellow-200';

    const toggleStatus = (id: string) => {
        setBeds(beds.map(b => b.id === id
            ? { ...b, status: b.status === 'Available' ? 'Occupied' : b.status === 'Occupied' ? 'Maintenance' : 'Available', patient: b.status === 'Available' ? 'New Patient' : null }
            : b
        ));
    };

    const counts = { Available: beds.filter(b => b.status === 'Available').length, Occupied: beds.filter(b => b.status === 'Occupied').length, Maintenance: beds.filter(b => b.status === 'Maintenance').length };

    return (
        <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-800">Bed Management</h2>

            <div className="grid grid-cols-3 gap-4">
                {[{ label: 'Available', count: counts.Available, color: 'text-green-600', bg: 'bg-green-50' },
                { label: 'Occupied', count: counts.Occupied, color: 'text-red-600', bg: 'bg-red-50' },
                { label: 'Maintenance', count: counts.Maintenance, color: 'text-yellow-600', bg: 'bg-yellow-50' }].map(c => (
                    <Card key={c.label} className={`p-4 ${c.bg}`}>
                        <p className="text-sm text-gray-500">{c.label}</p>
                        <p className={`text-3xl font-bold ${c.color}`}>{c.count}</p>
                    </Card>
                ))}
            </div>

            <div className="flex gap-2 flex-wrap">
                {wards.map(w => (
                    <button key={w} onClick={() => setFilter(w)}
                        className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${filter === w ? 'bg-blue-600 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
                        {w}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filtered.map(bed => (
                    <Card key={bed.id} className={`p-4 border ${statusColor(bed.status)}`}>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                {statusIcon(bed.status)}
                                <div>
                                    <p className="font-semibold text-gray-800">{bed.id}</p>
                                    <p className="text-xs text-gray-500">{bed.ward} · Floor {bed.floor}</p>
                                </div>
                            </div>
                            <button onClick={() => toggleStatus(bed.id)}
                                className="text-xs text-blue-600 hover:underline font-medium">
                                Change Status
                            </button>
                        </div>
                        {bed.patient && (
                            <div className="mt-3 pt-3 border-t border-gray-200 text-sm text-gray-600">
                                <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {bed.patient}</span>
                                <span className="text-xs text-gray-400 mt-1 block">Since: {bed.since}</span>
                            </div>
                        )}
                    </Card>
                ))}
            </div>
        </div>
    );
}

function PatientRecords({ searchQuery }: { searchQuery: string }) {
    const [patients, setPatients] = useState(initialPatients);
    const [selected, setSelected] = useState<any>(null);
    const [search, setSearch] = useState(searchQuery || '');

    const filtered = patients.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.id.toLowerCase().includes(search.toLowerCase()) ||
        p.condition.toLowerCase().includes(search.toLowerCase())
    );

    const statusColor = (s: string) => s === 'Critical' ? 'bg-red-100 text-red-700' : s === 'Stable' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700';

    const handleDischarge = (id: string) => {
        setPatients(patients.filter(p => p.id !== id));
        setSelected(null);
    };

    if (selected) {
        return (
            <div className="space-y-6">
                <Button variant="ghost" onClick={() => setSelected(null)}>← Back to Records</Button>
                <Card className="p-6">
                    <div className="flex items-start justify-between mb-6">
                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center">
                                <Users className="w-7 h-7 text-blue-600" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-gray-800">{selected.name}</h2>
                                <p className="text-gray-500">{selected.id} · {selected.age} yrs · {selected.gender}</p>
                            </div>
                        </div>
                        <Badge className={`${statusColor(selected.status)} border-none text-sm px-3 py-1`}>{selected.status}</Badge>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                        {[['Ward', selected.ward], ['Admitted On', selected.admittedOn], ['Blood Group', selected.bloodGroup],
                        ['Doctor', selected.doctor], ['Phone', selected.phone], ['Condition', selected.condition]].map(([label, val]) => (
                            <div key={label}>
                                <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">{label}</p>
                                <p className="font-medium text-gray-800">{val}</p>
                            </div>
                        ))}
                    </div>
                    <div className="mt-6 flex gap-3">
                        <Button variant="outline" className="border-red-200 text-red-600 hover:bg-red-50" onClick={() => handleDischarge(selected.id)}>
                            Discharge Patient
                        </Button>
                        <Button className="bg-blue-600 hover:bg-blue-700">
                            <FileText className="w-4 h-4 mr-2" /> Add Note
                        </Button>
                    </div>
                </Card>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-800">Patient Records</h2>
                <span className="text-sm text-gray-400">{filtered.length} patients</span>
            </div>
            <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name, ID or condition..."
                    className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div className="space-y-3">
                {filtered.map(p => (
                    <Card key={p.id} className="p-5 cursor-pointer hover:shadow-md transition-shadow" onClick={() => setSelected(p)}>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                                    <Users className="w-5 h-5 text-blue-600" />
                                </div>
                                <div>
                                    <p className="font-semibold text-gray-800">{p.name}</p>
                                    <p className="text-sm text-gray-500">{p.id} · {p.condition}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <Badge className={`${statusColor(p.status)} border-none`}>{p.status}</Badge>
                                <span className="text-sm text-gray-400 hidden md:block">{p.ward}</span>
                                <ChevronRight className="w-4 h-4 text-gray-300" />
                            </div>
                        </div>
                    </Card>
                ))}
                {filtered.length === 0 && (
                    <div className="text-center py-12 text-gray-400">
                        <Users className="w-12 h-12 mx-auto mb-3 opacity-30" />
                        <p>No patients found</p>
                    </div>
                )}
            </div>
        </div>
    );
}

function Appointments() {
    const [appointments, setAppointments] = useState(initialAppointments);
    const [showAdd, setShowAdd] = useState(false);
    const [form, setForm] = useState({ patient: '', doctor: '', dept: '', date: '', time: '', type: 'Consultation' });

    const statusColor = (s: string) => s === 'Confirmed' ? 'bg-green-100 text-green-700' : s === 'Pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700';

    const toggleStatus = (id: number) => {
        setAppointments(appointments.map(a => a.id === id
            ? { ...a, status: a.status === 'Pending' ? 'Confirmed' : a.status === 'Confirmed' ? 'Cancelled' : 'Pending' }
            : a
        ));
    };

    const handleAdd = () => {
        if (!form.patient || !form.doctor || !form.date) return;
        setAppointments([...appointments, { id: Date.now(), ...form, status: 'Pending' }]);
        setForm({ patient: '', doctor: '', dept: '', date: '', time: '', type: 'Consultation' });
        setShowAdd(false);
    };

    const handleDelete = (id: number) => setAppointments(appointments.filter(a => a.id !== id));

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-800">Appointments</h2>
                <Button onClick={() => setShowAdd(true)} className="bg-blue-600 hover:bg-blue-700">
                    <Plus className="w-4 h-4 mr-2" /> New Appointment
                </Button>
            </div>
            <div className="space-y-3">
                {appointments.map(a => (
                    <Card key={a.id} className="p-5">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center">
                                    <Calendar className="w-5 h-5 text-purple-600" />
                                </div>
                                <div>
                                    <p className="font-semibold text-gray-800">{a.patient}</p>
                                    <p className="text-sm text-gray-500">{a.doctor} · {a.dept} · {a.type}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="text-right hidden md:block">
                                    <p className="text-sm font-medium text-gray-700">{a.date}</p>
                                    <p className="text-xs text-gray-400">{a.time}</p>
                                </div>
                                <button onClick={() => toggleStatus(a.id)}>
                                    <Badge className={`${statusColor(a.status)} border-none cursor-pointer`}>{a.status}</Badge>
                                </button>
                                <button onClick={() => handleDelete(a.id)} className="text-gray-300 hover:text-red-500 transition-colors">
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            {showAdd && (
                <Modal title="New Appointment" onClose={() => setShowAdd(false)}>
                    <div className="space-y-4">
                        {[['Patient Name', 'patient'], ['Doctor', 'doctor'], ['Department', 'dept'], ['Date', 'date'], ['Time', 'time']].map(([label, key]) => (
                            <div key={key}>
                                <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
                                <input type={key === 'date' ? 'date' : 'text'} value={(form as any)[key]}
                                    onChange={e => setForm({ ...form, [key]: e.target.value })}
                                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500" />
                            </div>
                        ))}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                            <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}
                                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500">
                                <option>Consultation</option><option>Follow-up</option><option>Check-up</option><option>Surgery</option>
                            </select>
                        </div>
                        <div className="flex gap-3 pt-2">
                            <Button variant="outline" className="flex-1" onClick={() => setShowAdd(false)}>Cancel</Button>
                            <Button className="flex-1 bg-blue-600 hover:bg-blue-700" onClick={handleAdd}>Book</Button>
                        </div>
                    </div>
                </Modal>
            )}
        </div>
    );
}

function AdmitPatientModal({ onClose }: { onClose: () => void }) {
    const [form, setForm] = useState({ name: '', age: '', gender: 'Male', phone: '', bloodGroup: '', condition: '', ward: 'General Ward', doctor: '' });
    const [admitted, setAdmitted] = useState(false);

    const handleSubmit = () => {
        if (!form.name || !form.condition) return;
        setAdmitted(true);
    };

    if (admitted) {
        return (
            <Modal title="Patient Admitted" onClose={onClose}>
                <div className="text-center py-6">
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-lg font-bold text-gray-800 mb-2">{form.name} admitted successfully</h3>
                    <p className="text-gray-500 text-sm mb-2">Ward: {form.ward}</p>
                    <p className="text-gray-400 text-xs mb-6">Health ID: MHC{Math.floor(Math.random() * 100000)}</p>
                    <Button className="bg-blue-600 hover:bg-blue-700 w-full" onClick={onClose}>Done</Button>
                </div>
            </Modal>
        );
    }

    return (
        <Modal title="Admit New Patient" onClose={onClose}>
            <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                        <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
                        <input value={form.age} onChange={e => setForm({ ...form, age: e.target.value })}
                            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                        <select value={form.gender} onChange={e => setForm({ ...form, gender: e.target.value })}
                            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500">
                            <option>Male</option><option>Female</option><option>Other</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Blood Group</label>
                        <select value={form.bloodGroup} onChange={e => setForm({ ...form, bloodGroup: e.target.value })}
                            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500">
                            <option>A+</option><option>A-</option><option>B+</option><option>B-</option><option>O+</option><option>O-</option><option>AB+</option><option>AB-</option>
                        </select>
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                    <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Condition / Chief Complaint</label>
                    <textarea value={form.condition} onChange={e => setForm({ ...form, condition: e.target.value })} rows={2}
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 resize-none" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Ward</label>
                        <select value={form.ward} onChange={e => setForm({ ...form, ward: e.target.value })}
                            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500">
                            <option>General Ward</option><option>ICU</option><option>Pediatrics</option><option>Cardiology</option><option>OPD</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Assigned Doctor</label>
                        <select value={form.doctor} onChange={e => setForm({ ...form, doctor: e.target.value })}
                            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500">
                            <option>Dr. Ananya Mehta</option><option>Dr. Ravi Shankar</option><option>Dr. Suresh Kumar</option><option>Dr. Fatima Sheikh</option>
                        </select>
                    </div>
                </div>
                <div className="flex gap-3 pt-2">
                    <Button variant="outline" className="flex-1" onClick={onClose}>Cancel</Button>
                    <Button className="flex-1 bg-blue-600 hover:bg-blue-700" onClick={handleSubmit}>Admit Patient</Button>
                </div>
            </div>
        </Modal>
    );
}

// ─── Main Dashboard View ──────────────────────────────────────────────────────

function DashboardOverview({ setView }: { setView: (v: string) => void }) {
    const [chartMode, setChartMode] = useState<'weekly' | 'monthly'>('weekly');
    const [resources, setResources] = useState(initialResourceData);

    return (
        <div className="p-8 space-y-8 max-w-7xl mx-auto">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card className="p-6 cursor-pointer hover:shadow-md transition-shadow" onClick={() => setView('patients')}>
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm text-gray-500 mb-1">Total Admissions</p>
                            <h3 className="text-3xl font-bold text-gray-900">1,248</h3>
                            <Badge variant="secondary" className="mt-2 bg-green-100 text-green-700 hover:bg-green-100 border-none">+12% vs last month</Badge>
                        </div>
                        <Users className="text-blue-500 w-8 h-8" />
                    </div>
                </Card>
                <Card className="p-6 cursor-pointer hover:shadow-md transition-shadow" onClick={() => setView('beds')}>
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm text-gray-500 mb-1">Bed Occupancy</p>
                            <h3 className="text-3xl font-bold text-gray-900">82%</h3>
                            <div className="w-full bg-gray-100 h-2 mt-4 rounded-full overflow-hidden">
                                <div className="bg-orange-500 h-full w-[82%]" />
                            </div>
                        </div>
                        <Bed className="text-orange-500 w-8 h-8" />
                    </div>
                </Card>
                <Card className="p-6 cursor-pointer hover:shadow-md transition-shadow" onClick={() => setView('appointments')}>
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm text-gray-500 mb-1">Avg Wait Time</p>
                            <h3 className="text-3xl font-bold text-gray-900">18m</h3>
                            <Badge variant="secondary" className="mt-2 bg-blue-100 text-blue-700 hover:bg-blue-100 border-none">Improved efficiency</Badge>
                        </div>
                        <Calendar className="text-purple-500 w-8 h-8" />
                    </div>
                </Card>
                <Card className="p-6">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm text-gray-500 mb-1">Inventory Status</p>
                            <h3 className="text-3xl font-bold text-gray-900">Optimal</h3>
                            <Badge variant="secondary" className="mt-2 bg-green-100 text-green-700 hover:bg-green-100 border-none">95% stocked</Badge>
                        </div>
                        <ClipboardList className="text-teal-500 w-8 h-8" />
                    </div>
                </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Chart */}
                <Card className="col-span-2 p-6 shadow-sm border-gray-100">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="font-bold text-lg text-gray-800">Patient Inflow</h3>
                        <Button variant="ghost" size="sm" className="text-blue-600"
                            onClick={() => setChartMode(chartMode === 'weekly' ? 'monthly' : 'weekly')}>
                            {chartMode === 'weekly' ? 'Monthly' : 'Weekly'} View <ArrowRight className="w-4 h-4 ml-1" />
                        </Button>
                    </div>
                    <ResponsiveContainer width="100%" height={280}>
                        {chartMode === 'weekly' ? (
                            <LineChart data={patientArrivalData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                                <Tooltip />
                                <Line type="monotone" dataKey="count" stroke="#3b82f6" strokeWidth={3}
                                    dot={{ stroke: '#3b82f6', strokeWidth: 2, r: 4, fill: '#fff' }} activeDot={{ r: 6, strokeWidth: 0 }} />
                            </LineChart>
                        ) : (
                            <BarChart data={monthlyData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                                <Tooltip />
                                <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        )}
                    </ResponsiveContainer>
                </Card>

                {/* Resource Allocation */}
                <Card className="p-6 shadow-sm border-gray-100">
                    <h3 className="font-bold text-lg text-gray-800 mb-6">Resource Allocation</h3>
                    <div className="space-y-6">
                        {resources.map((res) => (
                            <div key={res.name} className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="font-medium text-gray-700">{res.name}</span>
                                    <span className="text-gray-500">{res.used} / {res.total}</span>
                                </div>
                                <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                                    <div className={`h-full transition-all ${(res.used / res.total) > 0.8 ? 'bg-red-500' : 'bg-blue-500'}`}
                                        style={{ width: `${(res.used / res.total) * 100}%` }} />
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-8 p-4 bg-blue-50 rounded-lg">
                        <p className="text-sm font-medium text-blue-800 flex items-center gap-2">
                            <TrendingUp className="w-4 h-4" /> Capacity Insights
                        </p>
                        <p className="text-xs text-blue-600 mt-1">Institutional bandwidth at 74%. Additional staff shift starts in 2 hours.</p>
                    </div>
                </Card>
            </div>
        </div>
    );
}

// ─── Root Component ───────────────────────────────────────────────────────────

export function HospitalDashboard() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [view, setView] = useState('dashboard');
    const [searchQuery, setSearchQuery] = useState('');
    const [showAdmit, setShowAdmit] = useState(false);

    const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && searchQuery.trim()) {
            setView('patients');
        }
    };

    const navItems = [
        { id: 'dashboard', label: 'Dashboard', icon: Activity },
        { id: 'staff', label: 'Staff Directory', icon: Users },
        { id: 'beds', label: 'Bed Management', icon: Bed },
        { id: 'patients', label: 'Patient Records', icon: ClipboardList },
        { id: 'appointments', label: 'Appointments', icon: Calendar },
    ];

    const viewTitles: Record<string, string> = {
        dashboard: 'Institutional Overview',
        staff: 'Staff Directory',
        beds: 'Bed Management',
        patients: 'Patient Records',
        appointments: 'Appointments',
    };

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar */}
            <div className="w-64 bg-white border-r hidden md:flex flex-col flex-shrink-0">
                <div className="p-6 border-b flex items-center gap-2">
                    <Building2 className="w-6 h-6 text-blue-600" />
                    <span className="font-bold text-xl text-gray-800">HospitalPortal</span>
                </div>
                <nav className="flex-1 p-4 space-y-1 mt-2">
                    {navItems.map(({ id, label, icon: Icon }) => (
                        <Button key={id} variant="ghost"
                            className={`w-full justify-start ${view === id ? 'text-blue-600 bg-blue-50' : 'text-gray-500 hover:text-blue-600'}`}
                            onClick={() => setView(id)}>
                            <Icon className="w-4 h-4 mr-3" /> {label}
                        </Button>
                    ))}
                </nav>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-y-auto">
                <header className="bg-white border-b px-8 py-4 flex items-center justify-between sticky top-0 z-10">
                    <div>
                        <div className="flex items-center gap-3">
                            <h1 className="text-2xl font-bold text-gray-800">{viewTitles[view]}</h1>
                            {user?.role === 'admin' && (
                                <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100 border-none px-3 py-1">
                                    <Shield className="w-3 h-3 mr-1" /> Audit Mode
                                </Badge>
                            )}
                        </div>
                        <p className="text-gray-500 text-sm">Managing health infrastructure for {user?.name || 'Authorized Facility'}</p>
                    </div>
                    <div className="flex items-center gap-3">
                        {user?.role === 'admin' && (
                            <Button variant="outline" onClick={() => navigate('/government')} className="border-purple-200 text-purple-600 hover:bg-purple-50">
                                <Activity className="w-4 h-4 mr-2" /> Back to Analytics
                            </Button>
                        )}
                        <Button variant="ghost" onClick={() => { try { navigate('/'); } catch { window.location.href = '/'; } }}>Logout</Button>
                        <Button variant="outline" onClick={() => { logout(); navigate('/'); }} className="border-gray-200 text-gray-600 hover:bg-gray-50">
                            Back to home
                        </Button>
                        <div className="relative">
                            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input type="text" placeholder="Search patient ID..." value={searchQuery}
                                onChange={e => setSearchQuery(e.target.value)}
                                onKeyDown={handleSearch}
                                className="pl-10 pr-4 py-2 bg-gray-100 border-none rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none w-52" />
                        </div>
                        <Button className="bg-blue-600 hover:bg-blue-700" onClick={() => setShowAdmit(true)}>
                            <UserPlus className="w-4 h-4 mr-2" /> Admit Patient
                        </Button>
                    </div>
                </header>

                {/* Render View */}
                {view === 'dashboard' && <DashboardOverview setView={setView} />}
                {view === 'staff' && <div className="p-8 max-w-5xl mx-auto"><StaffDirectory /></div>}
                {view === 'beds' && <div className="p-8 max-w-5xl mx-auto"><BedManagement /></div>}
                {view === 'patients' && <div className="p-8 max-w-5xl mx-auto"><PatientRecords searchQuery={searchQuery} /></div>}
                {view === 'appointments' && <div className="p-8 max-w-5xl mx-auto"><Appointments /></div>}
            </div>

            {/* Admit Patient Modal */}
            {showAdmit && <AdmitPatientModal onClose={() => setShowAdmit(false)} />}
        </div>
    );
}