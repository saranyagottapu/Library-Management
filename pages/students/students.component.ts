import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

interface IssuedBook {
  title: string;
  issueDate: string;
}

interface Student {
  id: number;
  name: string;
  rollNumber: string;
  email: string;
  phone: string;
  department: string;
  semester: number;
  profileImage: string;
  totalBooksIssued: number;
  issuedBooks: IssuedBook[];
}

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './students.component.html',
  styleUrl: './students.component.css'
})
export class StudentsComponent implements OnInit {
  students: Student[] = [];

  ngOnInit() {
    this.loadStudents();
  }

  loadStudents() {
    this.students = [
      {
        id: 1,
        name: 'Rajesh Kumar',
        rollNumber: 'CS-001',
        email: 'rajesh.kumar@college.edu',
        phone: '+91 98765 43210',
        department: 'Computer Science',
        semester: 4,
        profileImage: 'https://i.pravatar.cc/300?img=1',
        totalBooksIssued: 3,
        issuedBooks: [
          { title: 'The Great Gatsby', issueDate: '2026-01-15' },
          { title: 'To Kill a Mockingbird', issueDate: '2026-01-10' },
          { title: '1984', issueDate: '2026-01-08' }
        ]
      },
      {
        id: 2,
        name: 'Priya Sharma',
        rollNumber: 'CS-002',
        email: 'priya.sharma@college.edu',
        phone: '+91 98765 43211',
        department: 'Computer Science',
        semester: 3,
        profileImage: 'https://i.pravatar.cc/300?img=5',
        totalBooksIssued: 2,
        issuedBooks: [
          { title: 'Pride and Prejudice', issueDate: '2026-01-12' },
          { title: 'The Catcher in the Rye', issueDate: '2026-01-05' }
        ]
      },
      {
        id: 3,
        name: 'Arjun Patel',
        rollNumber: 'CS-003',
        email: 'arjun.patel@college.edu',
        phone: '+91 98765 43212',
        department: 'Computer Science',
        semester: 2,
        profileImage: 'https://i.pravatar.cc/300?img=3',
        totalBooksIssued: 1,
        issuedBooks: [
          { title: 'The Hobbit', issueDate: '2026-01-18' }
        ]
      },
      {
        id: 4,
        name: 'Neha Gupta',
        rollNumber: 'EC-001',
        email: 'neha.gupta@college.edu',
        phone: '+91 98765 43213',
        department: 'Electronics',
        semester: 4,
        profileImage: 'https://i.pravatar.cc/300?img=9',
        totalBooksIssued: 4,
        issuedBooks: [
          { title: 'Dune', issueDate: '2026-01-14' },
          { title: 'The Lord of the Rings', issueDate: '2026-01-11' },
          { title: 'The Great Gatsby', issueDate: '2026-01-09' },
          { title: 'To Kill a Mockingbird', issueDate: '2026-01-02' }
        ]
      },
      {
        id: 5,
        name: 'Vikram Singh',
        rollNumber: 'ME-001',
        email: 'vikram.singh@college.edu',
        phone: '+91 98765 43214',
        department: 'Mechanical',
        semester: 3,
        profileImage: 'https://i.pravatar.cc/300?img=12',
        totalBooksIssued: 2,
        issuedBooks: [
          { title: 'The Catcher in the Rye', issueDate: '2026-01-16' },
          { title: 'Pride and Prejudice', issueDate: '2026-01-07' }
        ]
      },
      {
        id: 6,
        name: 'Anjali Verma',
        rollNumber: 'CE-001',
        email: 'anjali.verma@college.edu',
        phone: '+91 98765 43215',
        department: 'Civil',
        semester: 2,
        profileImage: 'https://i.pravatar.cc/300?img=20',
        totalBooksIssued: 3,
        issuedBooks: [
          { title: 'The Hobbit', issueDate: '2026-01-13' },
          { title: '1984', issueDate: '2026-01-06' },
          { title: 'Dune', issueDate: '2026-01-03' }
        ]
      },
      {
        id: 7,
        name: 'Rohit Desai',
        rollNumber: 'CS-004',
        email: 'rohit.desai@college.edu',
        phone: '+91 98765 43216',
        department: 'Computer Science',
        semester: 1,
        profileImage: 'https://i.pravatar.cc/300?img=8',
        totalBooksIssued: 2,
        issuedBooks: [
          { title: 'The Great Gatsby', issueDate: '2026-01-17' },
          { title: 'The Hobbit', issueDate: '2026-01-04' }
        ]
      },
      {
        id: 8,
        name: 'Divya Nair',
        rollNumber: 'EC-002',
        email: 'divya.nair@college.edu',
        phone: '+91 98765 43217',
        department: 'Electronics',
        semester: 4,
        profileImage: 'https://i.pravatar.cc/300?img=47',
        totalBooksIssued: 0,
        issuedBooks: []
      }
    ];
  }

  getDepartmentColor(department: string): string {
    const colors: { [key: string]: string } = {
      'Computer Science': '#667eea',
      'Electronics': '#764ba2',
      'Mechanical': '#f093fb',
      'Civil': '#4facfe'
    };
    return colors[department] || '#667eea';
  }
}

