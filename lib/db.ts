// In-memory database for demo/testing
// In production, replace with real database (Supabase, PostgreSQL, etc.)

// Simple hash function for demo (NOT for production!)
// In production, use proper bcrypt with database
function simpleHash(password: string): string {
  return Buffer.from(password).toString('base64');
}

async function simpleVerify(hash: string, password: string): Promise<boolean> {
  return hash === Buffer.from(password).toString('base64');
}

export interface User {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
  createdAt: Date;
}

export interface ECGUpload {
  id: string;
  userId: string;
  fileName: string;
  fileData: string; // Base64 encoded
  uploadedAt: Date;
}

export interface ECGAnalysis {
  id: string;
  uploadId: string;
  userId: string;
  heartRate: number;
  heartRateVariability: number;
  qrsComplex: number;
  prInterval: number;
  qtInterval: number;
  diagnosis: string;
  confidence: number;
  signalQuality: number;
  analysisDate: Date;
}

export interface AuditLog {
  id: string;
  userId: string;
  action: string;
  details: Record<string, any>;
  timestamp: Date;
}

class InMemoryDatabase {
  private users: Map<string, User> = new Map();
  private usersByEmail: Map<string, User> = new Map();
  private uploads: Map<string, ECGUpload> = new Map();
  private analyses: Map<string, ECGAnalysis> = new Map();
  private auditLogs: ECGAnalysis[] = [];

  // User operations
  async createUser(email: string, name: string, password: string): Promise<User> {
    const existingUser = this.usersByEmail.get(email.toLowerCase());
    if (existingUser) {
      throw new Error('User already exists');
    }

    const passwordHash = simpleHash(password);
    const user: User = {
      id: this.generateId('user'),
      email,
      name,
      passwordHash,
      createdAt: new Date(),
    };

    this.users.set(user.id, user);
    this.usersByEmail.set(email.toLowerCase(), user);
    this.logAudit(user.id, 'user_created', { email });

    return { ...user, passwordHash: '' };
  }

  async getUserByEmail(email: string): Promise<User | null> {
    return this.usersByEmail.get(email.toLowerCase()) || null;
  }

  async getUserById(id: string): Promise<User | null> {
    return this.users.get(id) || null;
  }

  async verifyPassword(passwordHash: string, password: string): Promise<boolean> {
    return await simpleVerify(passwordHash, password);
  }

  // ECG Upload operations
  async createUpload(userId: string, fileName: string, fileData: string): Promise<ECGUpload> {
    const upload: ECGUpload = {
      id: this.generateId('upload'),
      userId,
      fileName,
      fileData,
      uploadedAt: new Date(),
    };

    this.uploads.set(upload.id, upload);
    this.logAudit(userId, 'ecg_uploaded', { fileName, uploadId: upload.id });

    return upload;
  }

  async getUploadsByUserId(userId: string): Promise<ECGUpload[]> {
    return Array.from(this.uploads.values()).filter((u) => u.userId === userId);
  }

  async getUploadById(id: string): Promise<ECGUpload | null> {
    return this.uploads.get(id) || null;
  }

  // ECG Analysis operations
  async createAnalysis(
    uploadId: string,
    userId: string,
    analysis: Omit<ECGAnalysis, 'id' | 'uploadId' | 'userId' | 'analysisDate'>
  ): Promise<ECGAnalysis> {
    const result: ECGAnalysis = {
      id: this.generateId('analysis'),
      uploadId,
      userId,
      ...analysis,
      analysisDate: new Date(),
    };

    this.analyses.set(result.id, result);
    this.logAudit(userId, 'analysis_created', { uploadId, analysisId: result.id });

    return result;
  }

  async getAnalysisByUploadId(uploadId: string): Promise<ECGAnalysis | null> {
    const analyses = Array.from(this.analyses.values()).filter((a) => a.uploadId === uploadId);
    return analyses[0] || null;
  }

  async getAnalysesByUserId(userId: string): Promise<ECGAnalysis[]> {
    return Array.from(this.analyses.values()).filter((a) => a.userId === userId);
  }

  // Audit operations
  private logAudit(userId: string, action: string, details: Record<string, any>): void {
    const log: AuditLog = {
      id: this.generateId('audit'),
      userId,
      action,
      details,
      timestamp: new Date(),
    };
    this.auditLogs.push(log);
  }

  async getAuditLogs(userId: string): Promise<AuditLog[]> {
    return this.auditLogs.filter((log) => log.userId === userId);
  }

  // Utility
  private generateId(prefix: string): string {
    return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  // Reset database (for testing)
  reset(): void {
    this.users.clear();
    this.usersByEmail.clear();
    this.uploads.clear();
    this.analyses.clear();
    this.auditLogs = [];
  }
}

// Singleton instance
export const db = new InMemoryDatabase();
