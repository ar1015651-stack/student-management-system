#ifndef STUDENT_H
#define STUDENT_H

#include <iostream>
using namespace std;

class Student {
private:
    int id;
    string name;
    float marks;

public:
    void input();
    void display();
    int getId();
    string getName();
    float getMarks();
};

#endif