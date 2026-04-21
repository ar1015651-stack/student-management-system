#include <iostream>
#include "Student.h"
#include "FileHandler.h"

using namespace std;

void showMenu() {
    cout << "\n====================================\n";
    cout << "   STUDENT MANAGEMENT SYSTEM\n";
    cout << "====================================\n";
    cout << "1. Add Student\n";
    cout << "2. Display All Students\n";
    cout << "3. Search Student\n";
    cout << "4. Delete Student\n";
    cout << "5. Exit\n";
    cout << "Enter your choice: ";
}

int main() {
    int choice, id;
    Student s;

    do {
        showMenu();
        cin >> choice;

        switch (choice) {
            case 1:
                cout << "\n--- Add Student ---\n";
                s.input();
                addStudent(s);
                cout << "Student added successfully!\n";
                break;

            case 2:
                displayStudents();
                break;

            case 3:
                cout << "Enter ID to search: ";
                cin >> id;
                searchStudent(id);
                break;

            case 4:
                cout << "Enter ID to delete: ";
                cin >> id;
                deleteStudent(id);
                break;

            case 5:
                cout << "Exiting program...\n";
                break;

            default:
                cout << "Invalid choice!\n";
        }

    } while (choice != 5);

    return 0;
}