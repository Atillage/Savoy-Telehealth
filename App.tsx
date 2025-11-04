import React, { useState } from "react";
import { LoginScreen } from "./components/LoginScreen";
import { PatientDashboard } from "./components/PatientDashboard";
import { PhysicianDashboard } from "./components/PhysicianDashboard";
import { AdminDashboard } from "./components/AdminDashboard";
import { VideoCallScreen } from "./components/VideoCallScreen";
import { PatientVideoCallScreen } from "./components/PatientVideoCallScreen";
import { CallOptionsOverlay } from "./components/CallOptionsOverlay";
import { AddUserForm } from "./components/AddUserForm";
import { AppointmentDetail } from "./components/AppointmentDetail";
import { ChartDetail } from "./components/ChartDetail";
import { BookAppointmentForm } from "./components/BookAppointmentForm";
import { EditUserForm } from "./components/EditUserForm";
import { Toaster } from "./components/ui/sonner";
import { toast } from "sonner@2.0.3";

export type UserRole = "patient" | "physician" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  status?: "active" | "inactive";
}

export interface Appointment {
  id: string;
  patientName: string;
  physicianName: string;
  date: string;
  time: string;
  status: "scheduled" | "completed" | "cancelled";
  type: "consultation" | "follow-up" | "emergency";
}

export interface Prescription {
  id: string;
  patientName: string;
  medication: string;
  dosage: string;
  instructions: string;
  prescribedBy: string;
  pharmacy: string;
  pharmacyPhone: string;
  status: "pending" | "sent" | "filled" | "refill-requested";
  refillable: boolean;
}

export interface Allergy {
  id: string;
  name: string;
  severity: 'mild' | 'moderate' | 'severe';
  reaction: string;
  notes?: string;
}

export interface PatientRecord {
  patientName: string;
  vitals: {
    bloodPressure: string;
    heartRate: string;
    temperature: string;
    weight: string;
  };
  history: {
    allergies: string;
    medications: string;
    conditions: string;
  };
  allergyList?: Allergy[];
}

type Screen =
  | "login"
  | "patient-dashboard"
  | "physician-dashboard"
  | "admin-dashboard"
  | "video-call"
  | "patient-video-call"
  | "call-options"
  | "add-user"
  | "appointment-detail"
  | "chart-detail";

export default function App() {
  const [currentScreen, setCurrentScreen] =
    useState<Screen>("login");
  const [currentUser, setCurrentUser] = useState<User | null>(
    null,
  );
  const [showOverlay, setShowOverlay] = useState<string | null>(
    null,
  );
  const [selectedAppointment, setSelectedAppointment] =
    useState<Appointment | null>(null);
  const [selectedUser, setSelectedUser] = useState<User | null>(
    null,
  );
  const [callPlatform, setCallPlatform] = useState<
    "zoom" | "whatsapp" | null
  >(null);

  // Mock data
  const [users, setUsers] = useState<User[]>([
    {
      id: "1",
      name: "Dr. Sarah Wilson",
      email: "sarah.wilson@hospital.com",
      role: "physician",
      status: "active",
    },
    {
      id: "2",
      name: "John Patient",
      email: "john.patient@email.com",
      role: "patient",
      status: "active",
    },
    {
      id: "3",
      name: "Admin User",
      email: "admin@hospital.com",
      role: "admin",
      status: "active",
    },
  ]);

  const [appointments, setAppointments] = useState<
    Appointment[]
  >([
    {
      id: "1",
      patientName: "John Patient",
      physicianName: "Dr. Sarah Wilson",
      date: "2025-09-02",
      time: "10:00 AM",
      status: "scheduled",
      type: "consultation",
    },
    {
      id: "2",
      patientName: "Jane Smith",
      physicianName: "Dr. Sarah Wilson",
      date: "2025-09-02",
      time: "11:30 AM",
      status: "scheduled",
      type: "follow-up",
    },
  ]);

  const [prescriptions, setPrescriptions] = useState<
    Prescription[]
  >([
    {
      id: "1",
      patientName: "John Patient",
      medication: "Amoxicillin",
      dosage: "500mg",
      instructions: "1 tablet twice daily",
      prescribedBy: "Dr. Sarah Wilson",
      pharmacy: "CVS Pharmacy",
      pharmacyPhone: "(555) 123-4567",
      status: "sent",
      refillable: true,
    },
  ]);

  const [patientRecords, setPatientRecords] = useState<
    PatientRecord[]
  >([
    {
      patientName: "John Patient",
      vitals: {
        bloodPressure: "120/80 mmHg",
        heartRate: "72 bpm",
        temperature: "98.6°F",
        weight: "165 lbs",
      },
      history: {
        allergies: "None known",
        medications: "Lisinopril 10mg",
        conditions: "Hypertension",
      },
      allergyList: [],
    },
    {
      patientName: "Jane Smith",
      vitals: {
        bloodPressure: "118/75 mmHg",
        heartRate: "68 bpm",
        temperature: "98.4°F",
        weight: "140 lbs",
      },
      history: {
        allergies: "Penicillin",
        medications: "None",
        conditions: "None",
      },
      allergyList: [
        {
          id: "1",
          name: "Penicillin",
          severity: "severe",
          reaction: "Anaphylaxis, difficulty breathing",
          notes: "Documented since childhood. Patient carries EpiPen.",
        },
      ],
    },
  ]);

  const handleLogin = (email: string, password: string) => {
    // Demo credentials validation
    const demoCredentials = {
      "john.patient@email.com": {
        password: "patient123",
        role: "patient" as UserRole,
      },
      "sarah.wilson@hospital.com": {
        password: "doctor123",
        role: "physician" as UserRole,
      },
      "admin@hospital.com": {
        password: "admin123",
        role: "admin" as UserRole,
      },
    };

    const credentials =
      demoCredentials[email as keyof typeof demoCredentials];

    if (credentials && credentials.password === password) {
      const user = users.find((u) => u.email === email);
      if (user) {
        setCurrentUser(user);
        switch (credentials.role) {
          case "patient":
            setCurrentScreen("patient-dashboard");
            break;
          case "physician":
            setCurrentScreen("physician-dashboard");
            break;
          case "admin":
            setCurrentScreen("admin-dashboard");
            break;
        }
        return true;
      }
    }
    return false;
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentScreen("login");
    setShowOverlay(null);
  };

  const handleJoinCall = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
    setShowOverlay("call-options");
  };

  const handleCallPlatformSelect = (
    platform: "zoom" | "whatsapp",
  ) => {
    setCallPlatform(platform);
    setShowOverlay(null);

    // Route to different video call screens based on user role
    if (currentUser?.role === "physician") {
      setCurrentScreen("patient-video-call");
    } else {
      setCurrentScreen("video-call");
    }
  };

  const handleAddUser = (newUser: Omit<User, "id">) => {
    const user: User = {
      ...newUser,
      id: (users.length + 1).toString(),
    };
    setUsers([...users, user]);
    setShowOverlay(null);
  };

  const handleBookAppointment = (appointmentData: {
    physicianName: string;
    date: string;
    time: string;
    type: "consultation" | "follow-up" | "emergency";
  }) => {
    const newAppointment: Appointment = {
      id: (appointments.length + 1).toString(),
      patientName: currentUser?.name || "",
      physicianName: appointmentData.physicianName,
      date: appointmentData.date,
      time: appointmentData.time,
      status: "scheduled",
      type: appointmentData.type,
    };

    setAppointments([...appointments, newAppointment]);
    setShowOverlay(null);
    toast.success("Appointment booked successfully!");
  };

  const handleUpdateAppointment = (
    updatedAppointment: Appointment,
  ) => {
    setAppointments(
      appointments.map((apt) =>
        apt.id === updatedAppointment.id
          ? updatedAppointment
          : apt,
      ),
    );
  };

  const handleUpdateUser = (updatedUser: User) => {
    setUsers(
      users.map((u) =>
        u.id === updatedUser.id ? updatedUser : u,
      ),
    );
    setShowOverlay(null);
    toast.success("User updated successfully");
  };

  const handleDeleteUser = (userId: string) => {
    setUsers(users.filter((u) => u.id !== userId));
    setShowOverlay(null);
    toast.success("User deleted successfully");
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case "login":
        return <LoginScreen onLogin={handleLogin} />;
      case "patient-dashboard":
        return (
          <PatientDashboard
            user={currentUser!}
            appointments={appointments.filter(
              (a) => a.patientName === currentUser?.name,
            )}
            prescriptions={prescriptions.filter(
              (p) => p.patientName === currentUser?.name,
            )}
            onJoinCall={handleJoinCall}
            onLogout={handleLogout}
            setPrescriptions={setPrescriptions}
            onBookAppointment={() =>
              setShowOverlay("book-appointment")
            }
            onEditAppointment={(appointment) => {
              setSelectedAppointment(appointment);
              setShowOverlay("appointment-detail");
            }}
          />
        );
      case "physician-dashboard":
        return (
          <PhysicianDashboard
            user={currentUser!}
            appointments={appointments}
            prescriptions={prescriptions}
            patientRecords={patientRecords}
            onLogout={handleLogout}
            onJoinCall={handleJoinCall}
            setPrescriptions={setPrescriptions}
            setAppointments={setAppointments}
            setPatientRecords={setPatientRecords}
          />
        );
      case "admin-dashboard":
        return (
          <AdminDashboard
            user={currentUser!}
            users={users}
            appointments={appointments}
            onLogout={handleLogout}
            onAddUser={() => setShowOverlay("add-user")}
            onViewAppointment={(appointment) => {
              setSelectedAppointment(appointment);
              setShowOverlay("appointment-detail");
            }}
            onViewChart={() => setCurrentScreen("chart-detail")}
            onEditUser={(user) => {
              setSelectedUser(user);
              setShowOverlay("edit-user");
            }}
          />
        );
      case "video-call":
        return (
          <VideoCallScreen
            appointment={selectedAppointment}
            platform={callPlatform}
            onEndCall={() => {
              setCurrentScreen(
                currentUser?.role === "patient"
                  ? "patient-dashboard"
                  : currentUser?.role === "physician"
                    ? "physician-dashboard"
                    : "admin-dashboard",
              );
              setCallPlatform(null);
              setSelectedAppointment(null);
            }}
          />
        );
      case "patient-video-call":
        return (
          <PatientVideoCallScreen
            appointment={selectedAppointment}
            platform={callPlatform}
            currentUser={currentUser!}
            onEndCall={() => {
              setCurrentScreen("physician-dashboard");
              setCallPlatform(null);
              setSelectedAppointment(null);
            }}
          />
        );
      case "chart-detail":
        return (
          <ChartDetail
            onBack={() => setCurrentScreen("admin-dashboard")}
          />
        );
      default:
        return <LoginScreen onLogin={handleLogin} />;
    }
  };

  const renderOverlay = () => {
    switch (showOverlay) {
      case "call-options":
        return (
          <CallOptionsOverlay
            onSelectPlatform={handleCallPlatformSelect}
            onCancel={() => setShowOverlay(null)}
          />
        );
      case "add-user":
        return (
          <AddUserForm
            onSave={handleAddUser}
            onCancel={() => setShowOverlay(null)}
          />
        );
      case "book-appointment":
        return currentUser ? (
          <BookAppointmentForm
            user={currentUser}
            onSave={handleBookAppointment}
            onCancel={() => setShowOverlay(null)}
          />
        ) : null;
      case "appointment-detail":
        return selectedAppointment ? (
          <AppointmentDetail
            appointment={selectedAppointment}
            onClose={() => setShowOverlay(null)}
            onSave={handleUpdateAppointment}
          />
        ) : null;
      case "edit-user":
        return selectedUser ? (
          <EditUserForm
            user={selectedUser}
            onSave={handleUpdateUser}
            onCancel={() => setShowOverlay(null)}
            onDelete={handleDeleteUser}
          />
        ) : null;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {renderScreen()}
      {renderOverlay()}
      <Toaster />
    </div>
  );
}