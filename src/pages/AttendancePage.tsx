import React, { useState, useEffect } from 'react';
import { User, AttendanceRecord } from '../types';
import { Store } from '../store';
import { Calendar, Search, CheckCircle, XCircle, Clock } from 'lucide-react';

interface AttendancePageProps {
  user: User;
}

const AttendancePage: React.FC<AttendancePageProps> = ({ user }) => {

  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [students, setStudents] = useState<User[]>([]);
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [search, setSearch] = useState('');

  const isTeacher = user.role === 'TEACHER';

  // ✅ Load attendance & students properly
  useEffect(() => {
    const loadData = async () => {
      const attendanceData = await Store.getAttendance();
      const usersData = await Store.getUsers();

      setAttendance(attendanceData);
      setStudents(usersData.filter((u: User) => u.role === 'STUDENT'));
    };

    loadData();
  }, []);

  const myAttendance = attendance.filter(a => a.studentId === user.id);

  // ✅ Correct updateStatus function (3 parameters only)
  const updateStatus = (
    studentId: string,
    studentName: string,
    status: 'PRESENT' | 'ABSENT' | 'LATE'
  ) => {
    const newRecord: AttendanceRecord = {
      id: `${studentId}-${selectedDate}`,
      studentId,
      studentName,
      date: selectedDate,
      status
    };

    const updated = [...attendance];
    const index = updated.findIndex(
      r => r.studentId === studentId && r.date === selectedDate
    );

    if (index > -1) {
      updated[index] = newRecord;
    } else {
      updated.push(newRecord);
    }

    setAttendance(updated);
    Store.updateAttendance(updated);
  };

  const filteredStudents = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  // ================= STUDENT VIEW =================
  if (!isTeacher) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-serif font-bold mb-6">
          Your Attendance Record
        </h1>

        {myAttendance.length === 0 ? (
          <p className="text-center text-slate-500 py-10">
            No attendance records found.
          </p>
        ) : (
          myAttendance.map(a => (
            <div
              key={a.id}
              className="p-4 border rounded-xl mb-3 flex justify-between"
            >
              <span>{a.date}</span>
              <span>{a.status}</span>
            </div>
          ))
        )}
      </div>
    );
  }

  // ================= TEACHER VIEW =================
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">

      <div className="flex justify-between mb-6">
        <h1 className="text-3xl font-bold">Attendance Registry</h1>

        <input
          type="date"
          value={selectedDate}
          onChange={e => setSelectedDate(e.target.value)}
          className="border px-3 py-2 rounded"
        />
      </div>

      <input
        placeholder="Search students..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        className="border px-3 py-2 rounded mb-6 w-full"
      />

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-3 text-left">Student</th>
            <th className="p-3 text-left">Email</th>
            <th className="p-3 text-left">Status</th>
            <th className="p-3 text-center">Mark</th>
          </tr>
        </thead>

        <tbody>
          {filteredStudents.map((student: User) => {
            const record = attendance.find(
              r => r.studentId === student.id && r.date === selectedDate
            );

            const status = record?.status || 'N/A';

            return (
              <tr key={student.id} className="border-t">
                <td className="p-3">{student.name}</td>
                <td className="p-3">{student.email}</td>
                <td className="p-3">{status}</td>
                <td className="p-3 text-center space-x-2">
                  <button
                    onClick={() =>
                      updateStatus(student.id, student.name, 'PRESENT')
                    }
                  >
                    Present
                  </button>

                  <button
                    onClick={() =>
                      updateStatus(student.id, student.name, 'ABSENT')
                    }
                  >
                    Absent
                  </button>

                  <button
                    onClick={() =>
                      updateStatus(student.id, student.name, 'LATE')
                    }
                  >
                    Late
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {filteredStudents.length === 0 && (
        <div className="text-center py-10">No students found.</div>
      )}
    </div>
  );
};

export default AttendancePage;