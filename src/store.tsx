import { User, Lecture, Test, GurukulNotification, AttendanceRecord } from "./types";

const STORAGE_KEYS = {
  CURRENT_USER: "gurukul_active_user",
  TOKEN: "gurukul_token",
  USERS: "gurukul_users",
  LECTURES: "gurukul_lectures",
  TESTS: "gurukul_tests",
  NOTIFICATIONS: "gurukul_notifications",
  ATTENDANCE: "gurukul_attendance",
  THEME: "gurukul_theme",
};

const getFromStorage = <T,>(key: string, defaultValue: T): T => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : defaultValue;
};

const saveToStorage = (key: string, data: any) => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const Store = {

  // ================= AUTH =================

  getToken: (): string | null =>
    localStorage.getItem(STORAGE_KEYS.TOKEN),

  setToken: (token: string | null): void => {
    if (token) localStorage.setItem(STORAGE_KEYS.TOKEN, token);
    else localStorage.removeItem(STORAGE_KEYS.TOKEN);
  },

  getCurrentUser: (): User | null =>
    getFromStorage<User | null>(STORAGE_KEYS.CURRENT_USER, null),

  setCurrentUser: (user: User | null): void => {
    if (user) saveToStorage(STORAGE_KEYS.CURRENT_USER, user);
    else localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  },

  logout: (): void => {
    localStorage.removeItem(STORAGE_KEYS.TOKEN);
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  },

  // ================= USERS =================

  getUsers: (): User[] =>
    getFromStorage<User[]>(STORAGE_KEYS.USERS, []),

  saveUsers: (users: User[]): void =>
    saveToStorage(STORAGE_KEYS.USERS, users),

  saveUser: (updatedUser: User): void => {
    const users = Store.getUsers();

    const updatedUsers = users.map((u) =>
      u.id === updatedUser.id ? updatedUser : u
    );

    saveToStorage(STORAGE_KEYS.USERS, updatedUsers);
  },

  // ================= LECTURES =================

  getLectures: (): Lecture[] =>
    getFromStorage<Lecture[]>(STORAGE_KEYS.LECTURES, []),

  addLecture: (lecture: Lecture): void => {
    const lectures = Store.getLectures();
    lectures.unshift(lecture);
    saveToStorage(STORAGE_KEYS.LECTURES, lectures);
  },

  // ================= TESTS =================

  getTests: (): Test[] =>
    getFromStorage<Test[]>(STORAGE_KEYS.TESTS, []),

  addTest: (test: Test): void => {
    const tests = Store.getTests();
    tests.unshift(test);
    saveToStorage(STORAGE_KEYS.TESTS, tests);
  },

  // ================= NOTIFICATIONS =================

  getNotifications: (): GurukulNotification[] =>
    getFromStorage<GurukulNotification[]>(STORAGE_KEYS.NOTIFICATIONS, []),

  addNotification: (notif: GurukulNotification): void => {
    const notifs = Store.getNotifications();
    notifs.unshift(notif);
    saveToStorage(STORAGE_KEYS.NOTIFICATIONS, notifs);
  },

  // ================= ATTENDANCE =================

  getAttendance: (): AttendanceRecord[] =>
    getFromStorage<AttendanceRecord[]>(STORAGE_KEYS.ATTENDANCE, []),

  updateAttendance: (records: AttendanceRecord[]): void =>
    saveToStorage(STORAGE_KEYS.ATTENDANCE, records),

  // ================= THEME =================

  getTheme: (): string =>
    localStorage.getItem(STORAGE_KEYS.THEME) || "light",

  setTheme: (theme: string): void =>
    localStorage.setItem(STORAGE_KEYS.THEME, theme),
};