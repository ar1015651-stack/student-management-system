#include "Student.h"

void Student::input() {
    cout << "Enter ID: ";
    cin >> id;
    cout << "Enter Name: ";
    cin >> name;
    cout << "Enter Marks: ";
    cin >> marks;
}

void Student::display() {
    cout << "ID: " << id 
         << " | Name: " << name 
         << " | Marks: " << marks << endl;
}

int Student::getId() { return id; }
string Student::getName() { return name; }
float Student::getMarks() { return marks; }