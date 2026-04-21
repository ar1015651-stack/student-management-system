#include "FileHandler.h"
#include <fstream>

void addStudent(Student s) {
    ofstream file("data.txt", ios::app);
    file << s.getId() << " "
         << s.getName() << " "
         << s.getMarks() << endl;
    file.close();
}

void displayStudents() {
    ifstream file("data.txt");
    int id;
    string name;
    float marks;

    cout << "\n--- Student Records ---\n";

    while (file >> id >> name >> marks) {
        cout << "ID: " << id 
             << " | Name: " << name 
             << " | Marks: " << marks << endl;
    }

    file.close();
}

void searchStudent(int id) {
    ifstream file("data.txt");
    int sid;
    string name;
    float marks;
    bool found = false;

    while (file >> sid >> name >> marks) {
        if (sid == id) {
            cout << "\nStudent Found:\n";
            cout << "ID: " << sid 
                 << " | Name: " << name 
                 << " | Marks: " << marks << endl;
            found = true;
            break;
        }
    }

    if (!found)
        cout << "Student not found!\n";

    file.close();
}

void deleteStudent(int id) {
    ifstream file("data.txt");
    ofstream temp("temp.txt");

    int sid;
    string name;
    float marks;
    bool found = false;

    while (file >> sid >> name >> marks) {
        if (sid != id) {
            temp << sid << " " << name << " " << marks << endl;
        } else {
            found = true;
        }
    }

    file.close();
    temp.close();

    remove("data.txt");
    rename("temp.txt", "data.txt");

    if (found)
        cout << "Student deleted successfully!\n";
    else
        cout << "Student not found!\n";
}