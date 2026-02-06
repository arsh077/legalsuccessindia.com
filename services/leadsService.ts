import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import { db } from './firebase';

interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  packageType: string;
  submittedAt: string;
  status: 'new' | 'contacted' | 'in-progress' | 'closed';
  notes?: string;
}

export const leadsService = {
  addLead: async (leadData: Omit<Lead, 'id' | 'submittedAt' | 'status'>) => {
    const payload = {
      ...leadData,
      status: 'new',
      submittedAt: serverTimestamp(),
    };
    const docRef = await addDoc(collection(db, 'leads'), payload);
    return {
      ...leadData,
      id: docRef.id,
      submittedAt: new Date().toISOString(),
      status: 'new',
    };
  },

  getAllLeads: async (): Promise<Lead[]> => {
    const leadsQuery = query(collection(db, 'leads'), orderBy('submittedAt', 'desc'));
    const snapshot = await getDocs(leadsQuery);
    return snapshot.docs.map(docSnap => {
      const data = docSnap.data() as any;
      const submittedAt = data.submittedAt?.toDate
        ? data.submittedAt.toDate().toISOString()
        : data.submittedAt || new Date().toISOString();
      return {
        id: docSnap.id,
        name: data.name || '',
        email: data.email || '',
        phone: data.phone || '',
        service: data.service || '',
        packageType: data.packageType || '',
        submittedAt,
        status: data.status || 'new',
        notes: data.notes,
      };
    });
  },

  listenLeads: (onUpdate: (leads: Lead[]) => void) => {
    const leadsQuery = query(collection(db, 'leads'), orderBy('submittedAt', 'desc'));
    return onSnapshot(leadsQuery, snapshot => {
      const items = snapshot.docs.map(docSnap => {
        const data = docSnap.data() as any;
        const submittedAt = data.submittedAt?.toDate
          ? data.submittedAt.toDate().toISOString()
          : data.submittedAt || new Date().toISOString();
        return {
          id: docSnap.id,
          name: data.name || '',
          email: data.email || '',
          phone: data.phone || '',
          service: data.service || '',
          packageType: data.packageType || '',
          submittedAt,
          status: data.status || 'new',
          notes: data.notes,
        };
      });
      onUpdate(items);
    });
  },

  updateLeadStatus: async (id: string, status: Lead['status']) => {
    await updateDoc(doc(db, 'leads', id), {
      status,
      updatedAt: serverTimestamp(),
    });
  },

  deleteLead: async (id: string) => {
    await deleteDoc(doc(db, 'leads', id));
  },

  getLeadsCount: async () => {
    const allLeads = await leadsService.getAllLeads();
    return allLeads.length;
  },

  getNewLeadsCount: async () => {
    const allLeads = await leadsService.getAllLeads();
    return allLeads.filter(l => l.status === 'new').length;
  },
};

export type { Lead };
