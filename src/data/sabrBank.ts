// بنك أسئلة «سبر» — مستخرج من ملفات التدريب (اختبارات سابقة لجامعة الملك سعود). مولَّد آليًا بواسطة scripts/build_sabr_bank.py
export interface SabrItem {
  id: string; unitId: string; lessonId: string; section: string; page: number; exam: string;
  stem: string; options: string[]; correct: number; folder: string; figure: boolean;
}
export const SABR_BANK: SabrItem[] = [
 {
  "id": "sabr-1.4-1",
  "unitId": "u1",
  "lessonId": "ch1-dimensional",
  "section": "1.4",
  "page": 7,
  "exam": "M1-46-2",
  "stem": "If the change of position x of a train is given by x = 1/2 at + bt (where a is the acceleration). The dimension of a is: 2 3",
  "options": [
   "LT -2",
   "LT 3",
   "LT-1",
   "LT-3"
  ],
  "correct": 0,
  "folder": "1rDTx7yGOWqo6NTDevhQhnyUtdh5EQiua",
  "figure": false
 },
 {
  "id": "sabr-1.4-2",
  "unitId": "u1",
  "lessonId": "ch1-dimensional",
  "section": "1.4",
  "page": 8,
  "exam": "M1-46-1",
  "stem": "Assume the equation used to describes a physical phenomenon has been given by A=k*B*D, where k is dimensionless, A in kg m /s , B in kg m/s , Using the dimensional analysis, the dimension of D is: 2 2 4 3",
  "options": [
   "MLT -1",
   "ML T -1",
   "MLT -2",
   "ML T -2"
  ],
  "correct": 0,
  "folder": "1rDTx7yGOWqo6NTDevhQhnyUtdh5EQiua",
  "figure": false
 },
 {
  "id": "sabr-1.4-3",
  "unitId": "u1",
  "lessonId": "ch1-dimensional",
  "section": "1.4",
  "page": 9,
  "exam": "M1-45-2",
  "stem": "The period P of a swinging pendulum depends only on the length of the pendulum L and the acceleration of gravity g. Which of the following formulas for P could be correct?",
  "options": [
   "P = 2𝝅√L/√G",
   "P = 2𝝅 L/G",
   "P = 2𝝅(L/G) 2",
   "P = 2𝝅√G/√L"
  ],
  "correct": 0,
  "folder": "1rDTx7yGOWqo6NTDevhQhnyUtdh5EQiua",
  "figure": false
 },
 {
  "id": "sabr-1.4-4",
  "unitId": "u1",
  "lessonId": "ch1-dimensional",
  "section": "1.4",
  "page": 10,
  "exam": "M1-45-1",
  "stem": "If the change of position X, of a car is given by: X= 1/2 at + bt (where a is the acceleration and b is constant). The dimensions of b are: 2 3",
  "options": [
   "LT -2",
   "LT 3",
   "LT-1",
   "LT-3"
  ],
  "correct": 3,
  "folder": "1rDTx7yGOWqo6NTDevhQhnyUtdh5EQiua",
  "figure": false
 },
 {
  "id": "sabr-1.4-5",
  "unitId": "u1",
  "lessonId": "ch1-dimensional",
  "section": "1.4",
  "page": 11,
  "exam": "M1-44-3",
  "stem": "If the velocity v is related to acceleration a and distance x by the following expression: v = 2ax The power p that makes this equation dimensionally consistent is: 2 p",
  "options": [
   "0",
   "1",
   "-1",
   "2"
  ],
  "correct": 1,
  "folder": "1rDTx7yGOWqo6NTDevhQhnyUtdh5EQiua",
  "figure": false
 },
 {
  "id": "sabr-1.4-6",
  "unitId": "u1",
  "lessonId": "ch1-dimensional",
  "section": "1.4",
  "page": 12,
  "exam": "M1-44-1",
  "stem": "In the following equation v= 2Bt + CRH, where v represents the velocity, t represents the time, and (B, C,R, and H) represent some physics quantities. What is the dimension of the physics quantity \"B\" that makes this equation correct from the dimension prospect?",
  "options": [
   "LT 3",
   "LT -2",
   "LT-1",
   "LT-3"
  ],
  "correct": 1,
  "folder": "1rDTx7yGOWqo6NTDevhQhnyUtdh5EQiua",
  "figure": false
 },
 {
  "id": "sabr-1.4-7",
  "unitId": "u1",
  "lessonId": "ch1-dimensional",
  "section": "1.4",
  "page": 13,
  "exam": "M1-42-1",
  "stem": "The acceleration a of a particle moving with uniform speed v in a circle of radius r is given by the expression a = k r v (k is dimensionless).Using the dimensional analysis, the values of n and m respectively are: n m",
  "options": [
   "1, -2",
   "-1, 2",
   "1, 2",
   "2, 3"
  ],
  "correct": 1,
  "folder": "1rDTx7yGOWqo6NTDevhQhnyUtdh5EQiua",
  "figure": false
 },
 {
  "id": "sabr-1.4-8",
  "unitId": "u1",
  "lessonId": "ch1-dimensional",
  "section": "1.4",
  "page": 14,
  "exam": "M1-40-2",
  "stem": "The equation for the change of position of a train is given by x = at + bt ,the dimensions of b are: 2 3",
  "options": [
   "T -3",
   "LT -3",
   "LT -2",
   "LT -1"
  ],
  "correct": 1,
  "folder": "1rDTx7yGOWqo6NTDevhQhnyUtdh5EQiua",
  "figure": false
 },
 {
  "id": "sabr-1.4-9",
  "unitId": "u1",
  "lessonId": "ch1-dimensional",
  "section": "1.4",
  "page": 15,
  "exam": "M1-38-1",
  "stem": "Assume the equation x = At +Bt + Ct describes the motion of an object, with x having the dimension of length and t having the dimension of time .A,B, and C are constants. The dimension of the constant B is: 3 2",
  "options": [
   "T -3",
   "LT -3",
   "LT -2",
   "LT -1"
  ],
  "correct": 2,
  "folder": "1rDTx7yGOWqo6NTDevhQhnyUtdh5EQiua",
  "figure": false
 },
 {
  "id": "sabr-1.4-10",
  "unitId": "u1",
  "lessonId": "ch1-dimensional",
  "section": "1.4",
  "page": 16,
  "exam": "",
  "stem": "Which of the following quantities has the same dimensions as the radial acceleration a =v /r? r 2",
  "options": [
   "Mgt -1",
   "Mvt -1",
   "Mgh",
   "Vt -1"
  ],
  "correct": 3,
  "folder": "1rDTx7yGOWqo6NTDevhQhnyUtdh5EQiua",
  "figure": false
 },
 {
  "id": "sabr-1.4-11",
  "unitId": "u1",
  "lessonId": "ch1-dimensional",
  "section": "1.4",
  "page": 17,
  "exam": "M1-36-2",
  "stem": "The dimension of 1/2 pv (Where p is the density and v is the speed)is 2",
  "options": [
   "M L T -1 5 2",
   "MLT 2",
   "ML T -1 -2",
   "None are true"
  ],
  "correct": 2,
  "folder": "1rDTx7yGOWqo6NTDevhQhnyUtdh5EQiua",
  "figure": false
 },
 {
  "id": "sabr-1.4-12",
  "unitId": "u1",
  "lessonId": "ch1-dimensional",
  "section": "1.4",
  "page": 18,
  "exam": "M1-36-1",
  "stem": "The equation for the final velocity of a train starting from rest is given by V = aV + bt. The dimension of b is f i",
  "options": [
   "L T 2",
   "LT-3",
   "LT-2",
   "LT-1"
  ],
  "correct": 2,
  "folder": "1rDTx7yGOWqo6NTDevhQhnyUtdh5EQiua",
  "figure": false
 },
 {
  "id": "sabr-1.4-13",
  "unitId": "u1",
  "lessonId": "ch1-dimensional",
  "section": "1.4",
  "page": 19,
  "exam": "",
  "stem": "From Hook s law, F = -kx, where F is the force with dimension of (MLT ), and x is spring extended length. The dimension of the spring constant k is: -2",
  "options": [
   "LT",
   "MT",
   "MT-2",
   "LT-2"
  ],
  "correct": 2,
  "folder": "1rDTx7yGOWqo6NTDevhQhnyUtdh5EQiua",
  "figure": false
 },
 {
  "id": "sabr-1.4-14",
  "unitId": "u1",
  "lessonId": "ch1-dimensional",
  "section": "1.4",
  "page": 21,
  "exam": "F-37-2",
  "stem": "The quantity with the same units as force times time, Ft, with dimensions MLT is: -1",
  "options": [
   "Mvr",
   "Mv",
   "Mv r 2",
   "Ma"
  ],
  "correct": 1,
  "folder": "1rDTx7yGOWqo6NTDevhQhnyUtdh5EQiua",
  "figure": false
 },
 {
  "id": "sabr-1.4-15",
  "unitId": "u1",
  "lessonId": "ch1-dimensional",
  "section": "1.4",
  "page": 22,
  "exam": "F-37-1",
  "stem": "Which of the following quantities has the same dimensions as kinetic energy, mv (Note: a & g: acceleration, m:mass, v:speed, t:time, x & h: distance) 2",
  "options": [
   "Ma",
   "Mxv",
   "Mvt",
   "Mgh"
  ],
  "correct": 3,
  "folder": "1rDTx7yGOWqo6NTDevhQhnyUtdh5EQiua",
  "figure": false
 },
 {
  "id": "sabr-1.5-1",
  "unitId": "u1",
  "lessonId": "ch1-dimensional",
  "section": "1.5",
  "page": 9,
  "exam": "M1-38-1",
  "stem": "The distance between two cities is 150mi. The number of kilometers between the two cities is:",
  "options": [
   "Equal to 100",
   "Larger than 200",
   "Smaller than 100",
   "None are true"
  ],
  "correct": 1,
  "folder": "1rDTx7yGOWqo6NTDevhQhnyUtdh5EQiua",
  "figure": false
 },
 {
  "id": "sabr-2.1-1",
  "unitId": "u2",
  "lessonId": "ch2-velocity",
  "section": "2.1",
  "page": 8,
  "exam": "M1-38-1",
  "stem": "Under which of the following conditions is the magnitude of the average velocity of a particle moving in one dimension smaller than the average speed over some time interval?",
  "options": [
   "A particle moves in the + x direction without reversing.",
   "A particle moves in the - x direction without reversing",
   "There are no conditions for which this is true",
   "A particle moves in the + x direction then reverses the direction of its motion"
  ],
  "correct": 3,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.1-2",
  "unitId": "u2",
  "lessonId": "ch2-velocity",
  "section": "2.1",
  "page": 9,
  "exam": "M1-41-1",
  "stem": "A car travels 40 km at an average speed of 80 km/h and then travels 40 km at an average speed of 40 km/h, the average speed of the car for this 80 km trip is",
  "options": [
   "62 km/h",
   "57 km/h",
   "36 km/h",
   "53 km/h"
  ],
  "correct": 3,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.1-3",
  "unitId": "u2",
  "lessonId": "ch2-velocity",
  "section": "2.1",
  "page": 10,
  "exam": "M1-42-2",
  "stem": "In one-dimensional motion, if an object moves from one place to another and then back to its original place, its average speed:",
  "options": [
   "Is positive.",
   "Is negative.",
   "Is Zero",
   "Depends on the direction"
  ],
  "correct": 0,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.1-4",
  "unitId": "u2",
  "lessonId": "ch2-velocity",
  "section": "2.1",
  "page": 11,
  "exam": "M1-44-3",
  "stem": "A train moves slowly along a straight portion of track according to the graph of position vs time in the Figure. The average velocity of the train during the time interval from 4.0 s to 8.0 s of motion is:",
  "options": [
   "2.0 m/s",
   "-2.5m/s",
   "2.5 m/s",
   "-2.0 m/s"
  ],
  "correct": 0,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": true
 },
 {
  "id": "sabr-2.1-5",
  "unitId": "u2",
  "lessonId": "ch2-velocity",
  "section": "2.1",
  "page": 12,
  "exam": "M1-45-1",
  "stem": "A car travels in a straight line at 40 km/h for 1 hour and at 60 km/h for 2 hours. The average speed of the car during the whole trip is :",
  "options": [
   "192 m/s",
   "14.8 m/s",
   "53.3 m/s",
   "29.6 m/s"
  ],
  "correct": 1,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.1-6",
  "unitId": "u2",
  "lessonId": "ch2-velocity",
  "section": "2.1",
  "page": 13,
  "exam": "M1-46-1",
  "stem": "A car travelled east 6 km in 3 min, then it reversed its direction and travelled 8 km in 5 min. what is the average velocity in (km/h)",
  "options": [
   "15",
   "-105",
   "105",
   "-15"
  ],
  "correct": 3,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.1-7",
  "unitId": "u2",
  "lessonId": "ch2-velocity",
  "section": "2.1",
  "page": 14,
  "exam": "M1-36-1",
  "stem": "Scalar quantity is completely specified by:",
  "options": [
   "Two values and has no direction",
   "A single value and has no direction",
   "A single value and a specified direction",
   "One direction and two angles"
  ],
  "correct": 1,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.1-8",
  "unitId": "u2",
  "lessonId": "ch2-velocity",
  "section": "2.1",
  "page": 15,
  "exam": "F-46-1",
  "stem": "An object starts from point (A), goes (50 km) in a straight line to point (B), immediately turns around, and returns to (A). The time for this round trip is (2 hours). The average speed of the car for this round trip (in units of m/s) is:",
  "options": [
   "0",
   "13.9",
   "27.8",
   "55.6"
  ],
  "correct": 1,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.1-9",
  "unitId": "u2",
  "lessonId": "ch2-velocity",
  "section": "2.1",
  "page": 16,
  "exam": "",
  "stem": "A railroad train travels forward along a straight track at 80 m/s for 1000 m and then travels at 50 m/s for the next 1000 m. The average velocity is:",
  "options": [
   "31.2 m/s",
   "44.7m/s",
   "56.3 m/s",
   "61.5 m/s"
  ],
  "correct": 3,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.1-10",
  "unitId": "u2",
  "lessonId": "ch2-velocity",
  "section": "2.1",
  "page": 17,
  "exam": "F-43-2",
  "stem": "How far does a boy run in 1.5 hours if his average speed is 2.23 m/s?",
  "options": [
   "8 km",
   "3 km",
   "6 km",
   "12 km"
  ],
  "correct": 3,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.1-11",
  "unitId": "u2",
  "lessonId": "ch2-velocity",
  "section": "2.1",
  "page": 18,
  "exam": "F-40-2",
  "stem": "A car moves 1.5 m in 1 s at a constant velocity. If it continues to move, how far will it travel in 5s?",
  "options": [
   "13.5m",
   "7.5 m",
   "15.5 m",
   "8.8 m"
  ],
  "correct": 1,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.1-12",
  "unitId": "u2",
  "lessonId": "ch2-velocity",
  "section": "2.1",
  "page": 19,
  "exam": "F-40-1",
  "stem": "A car goes on a certain road with an average speed of 30 km/h and returns along the same road with an average speed of 50 km/h. The average speed for the round trip is:",
  "options": [
   "53.2 km/h",
   "37.5 km/h",
   "42.7km/h",
   "32.1 km/h"
  ],
  "correct": 1,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.2-1",
  "unitId": "u2",
  "lessonId": "ch2-velocity",
  "section": "2.2",
  "page": 4,
  "exam": "M1-45-2",
  "stem": "A particle moves along the x axis according to the equation x = 5t - 4 t , where x is in 2 meters and t is in seconds. At t = 2 s, find its velocity.",
  "options": [
   "-4 m/s",
   "-11m/s",
   "4 m/s",
   "-8 m/s"
  ],
  "correct": 1,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.2-2",
  "unitId": "u2",
  "lessonId": "ch2-velocity",
  "section": "2.2",
  "page": 5,
  "exam": "M1-44-3",
  "stem": "A particle moves along the x axis. Its position varies with time according to the expression x=(3.0-2.0t) where x is in meters and t is in seconds. Its instantaneous velocity at t = 2.0s is: 2",
  "options": [
   "2.0 m/s",
   "-2.0m/s",
   "4.0m/s",
   "-4.0 m/s"
  ],
  "correct": 2,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.3-1",
  "unitId": "u2",
  "lessonId": "ch2-constant-acc",
  "section": "2.3",
  "page": 9,
  "exam": "M1-40-1",
  "stem": "Suppose a particle is moving in a straight line so that its position is given by the relationship x = (2.10 m/s )t + 2.8m. Find its instantaneous acceleration at 5 second. 2 3",
  "options": [
   "157.5m/s2",
   "12.6 m/s2",
   "262.5 m/s2",
   "62.5 m/s2"
  ],
  "correct": 3,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.3-2",
  "unitId": "u2",
  "lessonId": "ch2-constant-acc",
  "section": "2.3",
  "page": 10,
  "exam": "M1-40-1",
  "stem": "The velocity of a particle moving along the x- axis varies in time according to the expression V =30-6t , the average acceleration in the time interval t = 0 to t = 2.0 s will x 2",
  "options": [
   "10 m/s2",
   "13 m/s2",
   "-12 m/s2",
   "20 m/s2"
  ],
  "correct": 2,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.3-3",
  "unitId": "u2",
  "lessonId": "ch2-constant-acc",
  "section": "2.3",
  "page": 11,
  "exam": "M1-41-1",
  "stem": "Which of the following is true?",
  "options": [
   "If a car is traveling eastward, its accelerationis eastward",
   "If a car is slowing down, its acceleration must be negative",
   "A particle with constant acceleration can never stop and stay stopped",
   "None of those"
  ],
  "correct": 2,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.3-4",
  "unitId": "u2",
  "lessonId": "ch2-constant-acc",
  "section": "2.3",
  "page": 12,
  "exam": "M1-41-1",
  "stem": "The velocity of a particle moving along the x axis varies in time according to the expression Vx= (100- 5t ) m/s, where t is in seconds. Find the average acceleration in the time interval t=2 s to t=5 s. 2",
  "options": [
   "-35 m/s2",
   "17 m/s2",
   "46 m/s2",
   "-21m/s2"
  ],
  "correct": 0,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.3-5",
  "unitId": "u2",
  "lessonId": "ch2-constant-acc",
  "section": "2.3",
  "page": 13,
  "exam": "M1-43-1",
  "stem": "Considering the motion of a particle, which of the following quantities have always the same direction?",
  "options": [
   "Displacement and velocity",
   "Velocity and acceleration",
   "Acceleration and displacement",
   "All of the previous"
  ],
  "correct": 0,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.3-6",
  "unitId": "u2",
  "lessonId": "ch2-constant-acc",
  "section": "2.3",
  "page": 14,
  "exam": "M1-43-1",
  "stem": "Object moves along the x-axis according to the expression x= 5+9t-7t , where x is in meters and t is in seconds. At t=4.0 sec, the acceleration of the object will be: 2",
  "options": [
   "2 ms-2",
   "-5ms-2",
   "7ms-2",
   "-14 ms-2"
  ],
  "correct": 3,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.3-7",
  "unitId": "u2",
  "lessonId": "ch2-constant-acc",
  "section": "2.3",
  "page": 15,
  "exam": "M1-45-2",
  "stem": "Suppose an elevator is moving downward . It is slowing down as it approaches the ground level. Determine which velocity versus time graphs best describes the motion of the elevator.",
  "options": [
   "(III)",
   "(IV)",
   "(I)",
   "(II)"
  ],
  "correct": 3,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": true
 },
 {
  "id": "sabr-2.3-8",
  "unitId": "u2",
  "lessonId": "ch2-constant-acc",
  "section": "2.3",
  "page": 16,
  "exam": "M1-45-2",
  "stem": "If an object has negative velocity and negative acceleration with respect to an x axis (an east-west one- dimensional axis, taking east as a positive x-axis), one of the following is correct:",
  "options": [
   "Accelerating East",
   "Braking West",
   "Accelerating West",
   "Braking East"
  ],
  "correct": 2,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.3-9",
  "unitId": "u2",
  "lessonId": "ch2-constant-acc",
  "section": "2.3",
  "page": 17,
  "exam": "M1-46-1",
  "stem": "The following graph represents the relation between acceleration (a) and time (t) in 1D motion. Which of the following velocities (v) could be correct? (assume v = 0) i",
  "options": [
   "3t2",
   "-3t",
   "3t",
   "-3t2"
  ],
  "correct": 2,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": true
 },
 {
  "id": "sabr-2.3-10",
  "unitId": "u2",
  "lessonId": "ch2-constant-acc",
  "section": "2.3",
  "page": 18,
  "exam": "M1-46-2",
  "stem": "The next graph represents the change in velocity (v) with time (t) of motorcycle along a straight path. Which of the following accelerations (a) could be correct?",
  "options": [
   "-5t",
   "5t",
   "-5",
   "5"
  ],
  "correct": 2,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": true
 },
 {
  "id": "sabr-2.3-11",
  "unitId": "u2",
  "lessonId": "ch2-constant-acc",
  "section": "2.3",
  "page": 19,
  "exam": "M1-46-2",
  "stem": "A car travelled north, and its initial speed was 100 km/h, then it reversed its direction and reached a final speed of 50 km/h. If the total time was 10 s, what is the average car acceleration in (m/s )2",
  "options": [
   "1.4",
   "-1.4",
   "4.2",
   "-4.2"
  ],
  "correct": 3,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.5-1",
  "unitId": "u2",
  "lessonId": "ch2-constant-acc",
  "section": "2.5",
  "page": 15,
  "exam": "M1-35-2",
  "stem": "A motorist drives along a straight road at a constant speed of 36 m/s. One second after he passed a parked motorcycle police officer, the officer starts to accelerate uniformly at 3 m/s to overtake him. The time it takes the police officer to reach the motorist is: 2",
  "options": [
   "18 s",
   "27 s",
   "25 s",
   "21 s"
  ],
  "correct": 2,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.5-2",
  "unitId": "u2",
  "lessonId": "ch2-constant-acc",
  "section": "2.5",
  "page": 16,
  "exam": "M1-36-1",
  "stem": "A car driver starts with a velocity of 60 km/h along a highway road and continues with the same velocity for 5 minutes before accelerating until reaching 120 km/h in 2 minutes and then continues with 120 km/h for 10 minutes. The total distance travelled by the car is:",
  "options": [
   "28 km",
   "17 km",
   "10 km",
   "25 km"
  ],
  "correct": 0,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.5-3",
  "unitId": "u2",
  "lessonId": "ch2-constant-acc",
  "section": "2.5",
  "page": 17,
  "exam": "M1-36-2",
  "stem": "A jet plane lands with a speed of 100 m/s and it comes to rest with constant de- acceleration -5.00 m/s . From the instant the plane touches the runway, the time interval needed before it can come to rest is: 2",
  "options": [
   "20 s",
   "8 s",
   "22 s",
   "10 s"
  ],
  "correct": 0,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.5-4",
  "unitId": "u2",
  "lessonId": "ch2-constant-acc",
  "section": "2.5",
  "page": 18,
  "exam": "",
  "stem": "A train is moving along a straight track with a constant acceleration. Its velocity changes from 40 m/s to 80 m/s in a distance of 200 m. The acceleration of the train during this time is:",
  "options": [
   "9.6 m/s2",
   "6.9 m/s2",
   "1.2 m/s2",
   "12 m/s2"
  ],
  "correct": 3,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.5-5",
  "unitId": "u2",
  "lessonId": "ch2-constant-acc",
  "section": "2.5",
  "page": 19,
  "exam": "M1-38-1",
  "stem": "An airplane accelerates from rest down a runway at 3 m/s for 33 seconds until it 2 finally lifts off the ground. The distance traveled before taking off is:",
  "options": [
   "1310 m",
   "1530 m",
   "1740 m",
   "1630 m"
  ],
  "correct": 3,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.5-6",
  "unitId": "u2",
  "lessonId": "ch2-constant-acc",
  "section": "2.5",
  "page": 20,
  "exam": "M1-38-1",
  "stem": "A race car accelerates uniformly from 15 m/s to 45 m/s in 5 seconds. The acceleration of the car and the distance traveled are:",
  "options": [
   "10 m/s ,90 m 2",
   "6 m/s , 150 m 2",
   "8 m/s , 124 m 2",
   "10 m/s , 75 m 2"
  ],
  "correct": 1,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.5-7",
  "unitId": "u2",
  "lessonId": "ch2-constant-acc",
  "section": "2.5",
  "page": 21,
  "exam": "M1-40-1",
  "stem": "A truck covers 40.0 m in 8.50 s while smoothly slowing down to a final speed of 2.80 m/s. Find its original speed and its acceleration respectively",
  "options": [
   "12.21m/s, 2.20m/s2",
   "6.61 m/s, - 0.45 m/s2",
   "2.20 m/s, 16.6 m/s2",
   "6.61 m/s, 2.20 m/s2"
  ],
  "correct": 1,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.5-8",
  "unitId": "u2",
  "lessonId": "ch2-constant-acc",
  "section": "2.5",
  "page": 22,
  "exam": "M1-40-1",
  "stem": "A race car can be slow down with a constant acceleration 11m/s .If the car going 55m/s, how many meters will travel before it stops 2",
  "options": [
   "100 m",
   "138 m",
   "275 m",
   "214 m"
  ],
  "correct": 1,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.5-9",
  "unitId": "u2",
  "lessonId": "ch2-constant-acc",
  "section": "2.5",
  "page": 23,
  "exam": "M1-40-1",
  "stem": "A car, initially at rest, travels 20 m in 4 s along a straight line with constant acceleration. The acceleration of the car is:",
  "options": [
   "0.4m/s2",
   "1.3m/s2",
   "2.5m/s2",
   "10.0m/s2"
  ],
  "correct": 2,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.5-10",
  "unitId": "u2",
  "lessonId": "ch2-constant-acc",
  "section": "2.5",
  "page": 24,
  "exam": "M1-40-2",
  "stem": "A snake accelerates from rest at 50 m/s in striking a person. How much time does it 2 take to reach a speed of 100 km/h?",
  "options": [
   "2 s",
   "1 s",
   "0.6 s",
   "10 s"
  ],
  "correct": 2,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.5-11",
  "unitId": "u2",
  "lessonId": "ch2-constant-acc",
  "section": "2.5",
  "page": 25,
  "exam": "M1-40-2",
  "stem": "If an object has an initial velocity of 10 m/s in the x-direction and an acceleration of 2m/s . What will be its velocity after 10 seconds? 2",
  "options": [
   "30 m/s",
   "0 m/s",
   "-10 m/s",
   "-20 m/s"
  ],
  "correct": 0,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.5-12",
  "unitId": "u2",
  "lessonId": "ch2-constant-acc",
  "section": "2.5",
  "page": 26,
  "exam": "M1-40-2",
  "stem": "An engineer is designing the runway for an airport for the planes; the acceleration rate is 3 m/s If the take-off speed for this plane will be 65 m/s. What is the length for the runway? 2.",
  "options": [
   "502.7 m",
   "704 m",
   "970.7 m",
   "1117 m"
  ],
  "correct": 1,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.5-13",
  "unitId": "u2",
  "lessonId": "ch2-constant-acc",
  "section": "2.5",
  "page": 27,
  "exam": "M1-41-1",
  "stem": "Person applies brake to stop his car. As he brakes, the velocity of his car decreases at a constant rate of 5 m/s . If the initial velocity is 20 m/s, the car's stopping distance is 2",
  "options": [
   "60 m",
   "25 m",
   "50 m",
   "40 m"
  ],
  "correct": 3,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.5-14",
  "unitId": "u2",
  "lessonId": "ch2-constant-acc",
  "section": "2.5",
  "page": 28,
  "exam": "M1-42-2",
  "stem": "A car is traveling at a constant speed of 20 m/s. The driver of the car had to accelerate his speed by 3m/s once he passed a hidden police trap ( ),A police car starts from rest just as the speeder car passes it. What would be the acceleration of the police car to catch this speeder car in one minute? 2",
  "options": [
   "4.4 m/s2",
   "2.5m/s2",
   "5.2 m/s2",
   "3.7m/s2"
  ],
  "correct": 3,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.5-15",
  "unitId": "u2",
  "lessonId": "ch2-constant-acc",
  "section": "2.5",
  "page": 29,
  "exam": "M1-44-1",
  "stem": "A car driver starts with a velocity of 30 km/h along a road and continues with the same velocity for 5 minutes before accelerating until reaching 60 km/h in 2 minutes and then continues with constant velocity of 60 km/h for 10 minutes. The total distance traveled is:",
  "options": [
   "14 km",
   "7 km",
   "28 km",
   "17 km"
  ],
  "correct": 0,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.5-16",
  "unitId": "u2",
  "lessonId": "ch2-constant-acc",
  "section": "2.5",
  "page": 30,
  "exam": "M1-44-1",
  "stem": "A car initially moving with velocity 15 m/s, brakes at a constant rate of 3 m/s . How 2 far will it take to stop?",
  "options": [
   "37.5 m",
   "25 m",
   "50 m",
   "105 m"
  ],
  "correct": 0,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.5-17",
  "unitId": "u2",
  "lessonId": "ch2-constant-acc",
  "section": "2.5",
  "page": 31,
  "exam": "M1-44-3",
  "stem": "A car starting from rest and accelerating at a maximum acceleration of a for a time t. What is the maximum distance that you can travel in time t?",
  "options": [
   "2 at2",
   "1/2 at2",
   "At",
   "2 at"
  ],
  "correct": 1,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.5-18",
  "unitId": "u2",
  "lessonId": "ch2-constant-acc",
  "section": "2.5",
  "page": 32,
  "exam": "M1-44-3",
  "stem": "Car starting from rest accelerates at a constant rate, and it has traveled 42.0 m in 4.00 s The acceleration of the car is:",
  "options": [
   "1.20 m/s2",
   "2.40 m/s2",
   "3.50 m/s2",
   "5.25 m/s2"
  ],
  "correct": 3,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.5-19",
  "unitId": "u2",
  "lessonId": "ch2-constant-acc",
  "section": "2.5",
  "page": 33,
  "exam": "M1-44-3",
  "stem": "Engineer of a train traveling at 22 m/s applies a brake when he passes an amber signal ( ) The next signal is one km down the track and the train reaches it 75 s later. Assuming a uniform acceleration, the speed of the train at the second signal will be :",
  "options": [
   "2.1m/s",
   "9.8 m/s",
   "4.8 m/s",
   "6.8 m/s"
  ],
  "correct": 2,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.5-20",
  "unitId": "u2",
  "lessonId": "ch2-constant-acc",
  "section": "2.5",
  "page": 34,
  "exam": "M1-45-1",
  "stem": "A motor bike is moving at constant acceleration of 3 m/s . The time taken to change 2 the velocity of it from 20 km/h to 40 km/h is:",
  "options": [
   "7.58 s",
   "2.78 s",
   "1.85 s",
   "10.42 s"
  ],
  "correct": 2,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.5-21",
  "unitId": "u2",
  "lessonId": "ch2-constant-acc",
  "section": "2.5",
  "page": 35,
  "exam": "M1-45-2",
  "stem": "A race car starting from rest accelerates at a constant rate of 4.50 m/s . What is the 2 velocity of the car after it has traveled 25 m?",
  "options": [
   "10.6 m/s",
   "20 m/s",
   "15 m/s",
   "225 m/s"
  ],
  "correct": 2,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.5-22",
  "unitId": "u2",
  "lessonId": "ch2-constant-acc",
  "section": "2.5",
  "page": 36,
  "exam": "M1-46-1",
  "stem": "An airport runway is 200 m long. What is the maximum initial landing speed in m/s for an airplane, if the acceleration is assumed to be constant at 5.8 m/s and the airplane comes to stop at the end of the runway in m/s? 2",
  "options": [
   "24.5",
   "34.1",
   "48.2",
   "17.3"
  ],
  "correct": 2,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.5-23",
  "unitId": "u2",
  "lessonId": "ch2-constant-acc",
  "section": "2.5",
  "page": 37,
  "exam": "M1-46-2",
  "stem": "An airplane initial landing speed is 50 m/s. If it stops in 500 m, then the accelerattion (assumed to be constant) in m/s is: 2",
  "options": [
   "- 7.5",
   "10",
   "- 2.5",
   "5.0"
  ],
  "correct": 2,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.5-24",
  "unitId": "u2",
  "lessonId": "ch2-constant-acc",
  "section": "2.5",
  "page": 38,
  "exam": "",
  "stem": "Jet plane accelerates on a runway from rest at 4 m/s . After 5 sec, the velocity of the 2 jet is:",
  "options": [
   "10 m/s",
   "30 m/s",
   "50 m/s",
   "20 m/s"
  ],
  "correct": 3,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.5-25",
  "unitId": "u2",
  "lessonId": "ch2-constant-acc",
  "section": "2.5",
  "page": 39,
  "exam": "F-43-2",
  "stem": "A speed boat has a constant acceleration of 2 m/s . If the initial velocity of the boat is 2 6 m/s, its displacement after 8 sis?",
  "options": [
   "112 m",
   "124 m",
   "76 m",
   "83 m"
  ],
  "correct": 0,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.5-26",
  "unitId": "u2",
  "lessonId": "ch2-constant-acc",
  "section": "2.5",
  "page": 40,
  "exam": "F-40-2",
  "stem": "An object moving on the x axis with a constant acceleration increases its x coordinate by 80 m in a time of 5.0 s and has a velocity of +20 m/s at the end of this time. Determine the acceleration of the object during this motion in m/s .2",
  "options": [
   "1.6",
   "3.2",
   "2.8",
   "4.8"
  ],
  "correct": 0,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.5-27",
  "unitId": "u2",
  "lessonId": "ch2-constant-acc",
  "section": "2.5",
  "page": 41,
  "exam": "F-39-2",
  "stem": "A particle is moving along the x axis with constant acceleration from x = 2 m to x = 8 m during a 2.5 s time interval. The velocity of the particle at x = 8 m is 2.8 m/s, the acceleration during this time interval is:",
  "options": [
   "0.58 m/s2",
   "0.97 m/s2",
   "0.32 m/s2",
   "0.64 m/s2"
  ],
  "correct": 2,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.5-28",
  "unitId": "u2",
  "lessonId": "ch2-constant-acc",
  "section": "2.5",
  "page": 42,
  "exam": "F-37-2",
  "stem": "A motorist traveling at 90 km/h, then applied the brakes for 5 s. If the deceleration was 3 m/s , then his final speed is: 2",
  "options": [
   "10 m/s",
   "25 m/s",
   "15 m/s",
   "30 m/s"
  ],
  "correct": 0,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.5-29",
  "unitId": "u2",
  "lessonId": "ch2-constant-acc",
  "section": "2.5",
  "page": 43,
  "exam": "F-37-1",
  "stem": "A jet plane accelerates on a runway from rest at 6 mis. After 5 sec, the velocity of the jet is:",
  "options": [
   "10 m/s",
   "30 m/s",
   "3 m/s",
   "25 m/s"
  ],
  "correct": 1,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.5-30",
  "unitId": "u2",
  "lessonId": "ch2-constant-acc",
  "section": "2.5",
  "page": 44,
  "exam": "F-43-2",
  "stem": "A speed boat has a constant acceleration of 2 m/s . If the initial velocity of the boat is 2 6 m/s, its displacement after 8 s is?",
  "options": [
   "112 m",
   "124 m",
   "76 m",
   "83 m"
  ],
  "correct": 0,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.6-1",
  "unitId": "u2",
  "lessonId": "ch2-free-fall",
  "section": "2.6",
  "page": 14,
  "exam": "M1-35-2",
  "stem": "An object is thrown vertically upward and is caught 2 s later by someone at 8 m above the ground. The initial velocity of the object is:",
  "options": [
   "17 m/s",
   "16 m/s",
   "12 m/s",
   "14m/s"
  ],
  "correct": 3,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.6-2",
  "unitId": "u2",
  "lessonId": "ch2-free-fall",
  "section": "2.6",
  "page": 15,
  "exam": "M1-36-1",
  "stem": "An arrow is thrown vertically upwards from the ground with an initial velocity of 60 m/sec. Ignoring the air resistance; the arrow will be at the maximum height at the following time:",
  "options": [
   "6.0 sec",
   "12.0 sec",
   "3.0 sec",
   "9.0 sec"
  ],
  "correct": 0,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.6-3",
  "unitId": "u2",
  "lessonId": "ch2-free-fall",
  "section": "2.6",
  "page": 16,
  "exam": "M1-36-2",
  "stem": "A basketball player jumps straight up, and spends 0.8 s in the air before coming back down to the ground. The total vertical distance travelled by the player is",
  "options": [
   "3.2 m",
   "1.6 m",
   "6.4 m",
   "4.5 m"
  ],
  "correct": 1,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.6-4",
  "unitId": "u2",
  "lessonId": "ch2-free-fall",
  "section": "2.6",
  "page": 17,
  "exam": "M1-36-2",
  "stem": "A ball is thrown straight up in the air. At the highest point, the ball's..",
  "options": [
   "Velocity and acceleration are zero",
   "Velocity non zero but its acceleration is zero",
   "Velocity and acceleration are non zero",
   "Acceleration is non zero but velocity is zero"
  ],
  "correct": 3,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.6-5",
  "unitId": "u2",
  "lessonId": "ch2-free-fall",
  "section": "2.6",
  "page": 18,
  "exam": "M1-36-2",
  "stem": "A rock is dropped from rest from the top of a very high rise building. Approximately how far does the rock travel in the first 7 seconds of its free-fall?",
  "options": [
   "350 m",
   "123 m",
   "176 m",
   "240 m"
  ],
  "correct": 3,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.6-6",
  "unitId": "u2",
  "lessonId": "ch2-free-fall",
  "section": "2.6",
  "page": 19,
  "exam": "M1-36-2",
  "stem": "A mass is dropped from a height h above the ground, and freely falls under the influence of gravity. Which of the following graphs is correct? Consider the \"up\" direction to be positive.",
  "options": [
   "",
   "",
   "",
   ""
  ],
  "correct": 0,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": true
 },
 {
  "id": "sabr-2.6-7",
  "unitId": "u2",
  "lessonId": "ch2-free-fall",
  "section": "2.6",
  "page": 20,
  "exam": "",
  "stem": "A stone is thrown from the top of a building (60 m high) downwards with an initial velocity of 20 m/s. The time taken to reach the ground is:",
  "options": [
   "3.5 s",
   "1s",
   "2 s",
   "1.3 s"
  ],
  "correct": 2,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.6-8",
  "unitId": "u2",
  "lessonId": "ch2-free-fall",
  "section": "2.6",
  "page": 21,
  "exam": "",
  "stem": "Ball is thrown upwards. While the ball is in free fall, its acceleration",
  "options": [
   "Remains constant",
   "Decreases",
   "Increases",
   "Increases and then decreases"
  ],
  "correct": 0,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.6-9",
  "unitId": "u2",
  "lessonId": "ch2-free-fall",
  "section": "2.6",
  "page": 22,
  "exam": "M1-38-1",
  "stem": "Ball is thrown vertically upward and is caught 3 s later by someone at 4 m above the ground while it is going in the upward direction. The initial velocity of the object is :",
  "options": [
   "16 m/s",
   "12 m/s",
   "8 m/s",
   "6 m/s"
  ],
  "correct": 0,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.6-10",
  "unitId": "u2",
  "lessonId": "ch2-free-fall",
  "section": "2.6",
  "page": 23,
  "exam": "M1-38-1",
  "stem": "A ball is thrown upward. While the ball is in free fall, does its speed:",
  "options": [
   "Increase",
   "Decrease",
   "Remain constant",
   "Decrease and then increase"
  ],
  "correct": 3,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.6-11",
  "unitId": "u2",
  "lessonId": "ch2-free-fall",
  "section": "2.6",
  "page": 24,
  "exam": "M1-40-1",
  "stem": "A ball is thrown directly downward, with an initial speed of 8.00 m/s, from a height of 30.0 m. After what time interval does the ball strike the ground. (consider the up direction is the positive)",
  "options": [
   "2.97 s",
   "4.51 s",
   "1.79 s",
   "1.00 s"
  ],
  "correct": 2,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.6-12",
  "unitId": "u2",
  "lessonId": "ch2-free-fall",
  "section": "2.6",
  "page": 25,
  "exam": "M1-40-2",
  "stem": "A kangaroo is capable of jumping to a height of 2.62 m. Determine the take-off speed of the kangaroo.",
  "options": [
   "5.5 m/s",
   "7.17 m/s",
   "10.31 m/s",
   "14.14 m/s"
  ],
  "correct": 1,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.6-13",
  "unitId": "u2",
  "lessonId": "ch2-free-fall",
  "section": "2.6",
  "page": 26,
  "exam": "M1-40-2",
  "stem": "A ball thrown vertically from the ground level is caught 1.9 s later when it is at its highest point by a boy on a balcony which is 18 m height. Determine the initial velocity of the ball.",
  "options": [
   "19 m/s",
   "4.7 m/s",
   "10 m/s",
   "34 m/s"
  ],
  "correct": 0,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.6-14",
  "unitId": "u2",
  "lessonId": "ch2-free-fall",
  "section": "2.6",
  "page": 27,
  "exam": "M1-41-1",
  "stem": "A ball was thrown to a height of 10 m vertically upwards. The acceleration of the ball while coming down was - 9.8 m/s . What was the acceleration of the ball while it was 2 going up?",
  "options": [
   "+4.9 m/s2",
   "0",
   "+9.8m/s2",
   "-9.8 m/s2"
  ],
  "correct": 3,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.6-15",
  "unitId": "u2",
  "lessonId": "ch2-free-fall",
  "section": "2.6",
  "page": 28,
  "exam": "M1-42-2",
  "stem": "A man wants to measure the depth of a well ( ) by using a small stone and a stopwatch, so he dropped the stone inside the well. His stopwatch measured 2.8 seconds when the stone clashed with the water surface. What is the depth of this well?",
  "options": [
   "47.3 m",
   "32.2 m",
   "38.4 m",
   "55 m"
  ],
  "correct": 2,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.6-16",
  "unitId": "u2",
  "lessonId": "ch2-free-fall",
  "section": "2.6",
  "page": 29,
  "exam": "M1-43-1",
  "stem": "A stone is thrown straight downward with an initial speed of 9.0 m/s from the roof of a 45.0 m tall building. The time taken by the stone to touch the ground is:",
  "options": [
   "1.8 s",
   "2.25 s",
   "3.32 s",
   "4.9 s"
  ],
  "correct": 1,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.6-17",
  "unitId": "u2",
  "lessonId": "ch2-free-fall",
  "section": "2.6",
  "page": 30,
  "exam": "M1-44-1",
  "stem": "If a ball is thrown upward, what are its velocity and acceleration at the highest point it reaches:",
  "options": [
   "V = 9.8Ĵ, a = 9.8ĵ",
   "V = 0, a = -9.8Ĵ",
   "V = - 9.8Ĵ, a = 0",
   "Both 0"
  ],
  "correct": 1,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.6-18",
  "unitId": "u2",
  "lessonId": "ch2-free-fall",
  "section": "2.6",
  "page": 31,
  "exam": "M1-44-1",
  "stem": "Ali throws a ball straight up to Omar ,who is standing on a balacony 3.8 m above Ali. When Omar catches the ball, it is still moving upward at a speed of 2.8 m/s. With what initial speed did Ali throw the ball ?",
  "options": [
   "7m/s",
   "12.3 m/s",
   "10.6 m/s",
   "9.1m/s"
  ],
  "correct": 3,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.6-19",
  "unitId": "u2",
  "lessonId": "ch2-free-fall",
  "section": "2.6",
  "page": 32,
  "exam": "M1-44-3",
  "stem": "A ball is thrown straight up. When the ball reached its maximum height, which of the following statements is false for the ball:",
  "options": [
   "Its acceleration is not zero",
   "Its acceleration is zero",
   "Its final speed is zero",
   "Its initial speed is not zero"
  ],
  "correct": 1,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.6-20",
  "unitId": "u2",
  "lessonId": "ch2-free-fall",
  "section": "2.6",
  "page": 33,
  "exam": "M1-44-3",
  "stem": "A stone is dropped from rest from the top of a tall building. After 3 s of free fall, its displacement from top of the building is:",
  "options": [
   "-44,1m",
   "+54,2 m",
   "-23.3 m",
   "+38.2 m"
  ],
  "correct": 0,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.6-21",
  "unitId": "u2",
  "lessonId": "ch2-free-fall",
  "section": "2.6",
  "page": 34,
  "exam": "M1-44-3",
  "stem": "A rocket rises vertically, from rest, with an acceleration of 3.2 m/s until it runs out of fuel at an altitude of 1200 m. After this point, its acceleration is that of gravity (downward). What maximum altitude does the rocket reach 2",
  "options": [
   "1592 m",
   "1478 m",
   "1688 m",
   "1796 m"
  ],
  "correct": 0,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.6-22",
  "unitId": "u2",
  "lessonId": "ch2-free-fall",
  "section": "2.6",
  "page": 35,
  "exam": "M1-45-1",
  "stem": "A box falls from an elevator that is ascending (moving upward) with velocity of 2 m/s. How long will it take the box to reach its maximum height?",
  "options": [
   "0.2 s",
   "1.2 s",
   "0.8 s",
   "1.5 s"
  ],
  "correct": 0,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.6-23",
  "unitId": "u2",
  "lessonId": "ch2-free-fall",
  "section": "2.6",
  "page": 36,
  "exam": "M1-45-1",
  "stem": "A ball is thrown vertically upward. It reaches its maximum height in 3 s. The maximum height achieved by the ball is:",
  "options": [
   "132 m",
   "118 m",
   "88 m",
   "44 m"
  ],
  "correct": 3,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.6-24",
  "unitId": "u2",
  "lessonId": "ch2-free-fall",
  "section": "2.6",
  "page": 37,
  "exam": "M1-45-2",
  "stem": "A stone is thrown straight upward with a speed of 20 m/s. It is caught on its way down at a point 5m above where it was thrown. How long did the trip take?",
  "options": [
   "3.8 s",
   "1.9 s",
   "0.8 s",
   "1.5 s"
  ],
  "correct": 0,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.6-25",
  "unitId": "u2",
  "lessonId": "ch2-free-fall",
  "section": "2.6",
  "page": 38,
  "exam": "M1-45-2",
  "stem": "A bag is dropped from a balloon that is 300 m above the ground and rising vertically at 13 m/s. For the bag, its speed 5 s after it is released is:",
  "options": [
   "27m/s",
   "49 m/s",
   "39 m/s",
   "36 m/s"
  ],
  "correct": 3,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.6-26",
  "unitId": "u2",
  "lessonId": "ch2-free-fall",
  "section": "2.6",
  "page": 39,
  "exam": "M1-46-1",
  "stem": "A stone is thrown from the top of building with an initial velocity of 20 m/s downward. The height of the building is 60 m above the ground. How much time elapses between the instant of release and the instant of impact with the ground?",
  "options": [
   "2 s",
   "9 s",
   "4 s",
   "5 s"
  ],
  "correct": 0,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.6-27",
  "unitId": "u2",
  "lessonId": "ch2-free-fall",
  "section": "2.6",
  "page": 40,
  "exam": "M1-46-1",
  "stem": "A stone is dropped from the rest from a top of tall building. After 3 s of free fall, its displacement from top of the building is:",
  "options": [
   "– 44.1 m",
   "– 23.3 m",
   "+ 54.2 m",
   "+ 38.2 m"
  ],
  "correct": 0,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.6-28",
  "unitId": "u2",
  "lessonId": "ch2-free-fall",
  "section": "2.6",
  "page": 41,
  "exam": "M1-46-2",
  "stem": "As a free-falling object speeds-up, what is happening to its acceleration due to gravity?",
  "options": [
   "Decreases",
   "None",
   "Increases",
   "Stays the same"
  ],
  "correct": 3,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.6-29",
  "unitId": "u2",
  "lessonId": "ch2-free-fall",
  "section": "2.6",
  "page": 42,
  "exam": "M1-46-2",
  "stem": "A worker ascending at 7m/s in an open elevator 20 m above the ground accidently drops a stone. The velocity of the stone just before touching the ground is :",
  "options": [
   "-21 m/s",
   "58 m/s",
   "-14 m/s",
   "18 m/s"
  ],
  "correct": 0,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.6-30",
  "unitId": "u2",
  "lessonId": "ch2-free-fall",
  "section": "2.6",
  "page": 43,
  "exam": "M1-46-2",
  "stem": "Freely falling body is found to be moving downwards at - 27.2 m/s at one instant. If it continues to fall, 1 second later the object would be moving with a downward velocity?",
  "options": [
   "27 m/s",
   "-57m/s",
   "-37 m/s",
   "47m/s"
  ],
  "correct": 2,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.6-31",
  "unitId": "u2",
  "lessonId": "ch2-free-fall",
  "section": "2.6",
  "page": 44,
  "exam": "F-37-1",
  "stem": "Man inside a balloon moving upward at 9.6 mis. He drops a box from a height of 20 m above the ground. The velocity of the box just before touching the ground is:",
  "options": [
   "14 m/s",
   "21 m/s",
   "20 m/s",
   "22 m/s"
  ],
  "correct": 3,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.6-32",
  "unitId": "u2",
  "lessonId": "ch2-free-fall",
  "section": "2.6",
  "page": 45,
  "exam": "F-46-1",
  "stem": "A stone is released from rest from the edge of a building roof (190 m) above the ground. The speed of the stone (in units of m/s), just before striking the ground, is:",
  "options": [
   "43",
   "120",
   "61",
   "190"
  ],
  "correct": 2,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.6-33",
  "unitId": "u2",
  "lessonId": "ch2-free-fall",
  "section": "2.6",
  "page": 46,
  "exam": "F-45-1",
  "stem": "A stone is dropped from a high building. When the stone strikes the floor, its velocity is 20 m/s. The height of the building is:",
  "options": [
   "20.4 m",
   "22 m",
   "40m",
   "44.8 m"
  ],
  "correct": 0,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.6-34",
  "unitId": "u2",
  "lessonId": "ch2-free-fall",
  "section": "2.6",
  "page": 47,
  "exam": "F-40-2",
  "stem": "A rock is thrown straight downward from an unknown height above the ground with an initial speed of 10 m/s. It strikes the ground 3.0 s later. Determine the initial height of the rock above the ground.",
  "options": [
   "74 m",
   "44 m",
   "134 m",
   "94 m"
  ],
  "correct": 0,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.6-35",
  "unitId": "u2",
  "lessonId": "ch2-free-fall",
  "section": "2.6",
  "page": 48,
  "exam": "F-39-2",
  "stem": "If a ball is thrown straight upward with velocity v = 30 m/s to reach a maximum i height y, its velocity at the midway point is:",
  "options": [
   "25.25 m/s",
   "11.11 m/s",
   "31.31 m/s",
   "21.21 m/s"
  ],
  "correct": 3,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-2.6-36",
  "unitId": "u2",
  "lessonId": "ch2-free-fall",
  "section": "2.6",
  "page": 49,
  "exam": "F-37-2",
  "stem": "A ball is thrown up from the top of a building 35 m high with initial velocity of 15 m/s. the time at which the ball reaches its maximum height is:",
  "options": [
   "2.21 s",
   "3.32 s",
   "1.53 s",
   "4.13 s"
  ],
  "correct": 2,
  "folder": "1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT",
  "figure": false
 },
 {
  "id": "sabr-3.1-1",
  "unitId": "u3",
  "lessonId": "ch3-coordinates",
  "section": "3.1",
  "page": 7,
  "exam": "M1-40-1",
  "stem": "Two points in the xy plane have Cartesian coordinates (2.00, -4.00) m and (-3.00, 3.00) m. Determine the distance between them and their polar coordinates.",
  "options": [
   "25m (2m,-37.9°) (9,-45°)",
   "8.6m (4.47m,-63.4°) (4.24,-45°)",
   "4.3m (3.32m, -26.6°) (18.9, -26.6°)",
   "None are true"
  ],
  "correct": 1,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": false
 },
 {
  "id": "sabr-3.3-1",
  "unitId": "u3",
  "lessonId": "ch3-components",
  "section": "3.3",
  "page": 6,
  "exam": "M1-45-1",
  "stem": "The magnitude of the sum of two vectors A and B is maximum:",
  "options": [
   "Angle between vectors A and B is 45o",
   "When vectors A and B are in same direction",
   "When vectors A and B in opposite direction",
   "None are true"
  ],
  "correct": 1,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": false
 },
 {
  "id": "sabr-3.3-2",
  "unitId": "u3",
  "lessonId": "ch3-components",
  "section": "3.3",
  "page": 7,
  "exam": "M1-36-2",
  "stem": "A hiker begins a trip by first walking 3.0 km to the west then walks 4.0 km in north direction, what is the magnitude and direction of his resultant displacement?",
  "options": [
   "5 Km, 53.2° from the north to the west",
   "7 Km, 53.2° from the east to the north",
   "25 Km, 63.80 from the east to the north",
   "5 Km, 53.1° from west to north"
  ],
  "correct": 3,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": false
 },
 {
  "id": "sabr-3.3-3",
  "unitId": "u3",
  "lessonId": "ch3-components",
  "section": "3.3",
  "page": 8,
  "exam": "M1-38-1",
  "stem": "Vector B is added to vector A, under what conditions does the resultant vector A + B have magnitude A + B?",
  "options": [
   "A and Bare parallel and in opposite directions",
   "A and Bare parallel and in the same direction",
   "A and Bare perpendicular",
   "A and B are anti-parallel"
  ],
  "correct": 1,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": false
 },
 {
  "id": "sabr-3.3-4",
  "unitId": "u3",
  "lessonId": "ch3-components",
  "section": "3.3",
  "page": 9,
  "exam": "M1-40-1",
  "stem": "The diagram below shows 3 vectors which sum to zero, all of equal length. Which statement below is true?",
  "options": [
   "A + B = B - C",
   "A - B = 2A - C",
   "A - B = 2A + C",
   "2A + 2B = 2C"
  ],
  "correct": 2,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": true
 },
 {
  "id": "sabr-3.3-5",
  "unitId": "u3",
  "lessonId": "ch3-components",
  "section": "3.3",
  "page": 10,
  "exam": "M1-40-1",
  "stem": "Under what condition does the resultant vector A + B have magnitude A + B ?",
  "options": [
   "Vectors A and B are parallel and in opposite directions.",
   "Vectors A and B are parallel and in the same direction.",
   "Vectors A and B are perpendicular.",
   "Under no condition"
  ],
  "correct": 1,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": false
 },
 {
  "id": "sabr-3.3-6",
  "unitId": "u3",
  "lessonId": "ch3-components",
  "section": "3.3",
  "page": 12,
  "exam": "M1-42-2",
  "stem": "A + B = C and their magnitudes are given by A + B = C, then the vectors A and B are oriented:",
  "options": [
   "Perpendicular relative to one other",
   "Parallel to each other (in the same direction)",
   "Antiparallel to each other (in opposite directions)",
   "Its can not be known"
  ],
  "correct": 1,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": false
 },
 {
  "id": "sabr-3.3-7",
  "unitId": "u3",
  "lessonId": "ch3-components",
  "section": "3.3",
  "page": 13,
  "exam": "M1-43-1",
  "stem": "If the component of vector A along the direction of vector B is zero, what can you conclude about the two vectors?",
  "options": [
   "The two vectors are parallel to each other",
   "The two vector makes 45° with each other",
   "The two vectors are perpendicular to the x-axis",
   "The two vectors are perpendicular to each other"
  ],
  "correct": 3,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": false
 },
 {
  "id": "sabr-3.3-8",
  "unitId": "u3",
  "lessonId": "ch3-components",
  "section": "3.3",
  "page": 14,
  "exam": "F-46-1",
  "stem": "A pedestrian moves 6 km east and then 13 km north. The magnitude and direction of the resultant displacement vector are:",
  "options": [
   "14.3 km, 65.2°",
   "7 km, 65.2°",
   "19 km, 65.2)",
   "7 km, 0°"
  ],
  "correct": 0,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": false
 },
 {
  "id": "sabr-3.3-9",
  "unitId": "u3",
  "lessonId": "ch3-components",
  "section": "3.3",
  "page": 15,
  "exam": "F-37-2",
  "stem": "If two vectors, A=3i - X j and B=4i+3j are perpendicular to each other, The magnitude of A is:",
  "options": [
   "3",
   "5",
   "4",
   "6"
  ],
  "correct": 1,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": false
 },
 {
  "id": "sabr-3.4-1",
  "unitId": "u3",
  "lessonId": "ch3-components",
  "section": "3.4",
  "page": 18,
  "exam": "M1-46-2",
  "stem": "If A = and B = , in polar coordinates, what is the magnitude of the sum of these two vectors?",
  "options": [
   "12.5 m",
   "9.3 m",
   "10.2 m",
   "11.9 m"
  ],
  "correct": 3,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": false
 },
 {
  "id": "sabr-3.4-2",
  "unitId": "u3",
  "lessonId": "ch3-components",
  "section": "3.4",
  "page": 19,
  "exam": "M1-44-1",
  "stem": "If A = 12i-16j and B = -24i+20j, the magnitude of the vector C=2A - B is:",
  "options": [
   "42",
   "64",
   "60",
   "71"
  ],
  "correct": 3,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": false
 },
 {
  "id": "sabr-3.4-3",
  "unitId": "u3",
  "lessonId": "ch3-components",
  "section": "3.4",
  "page": 20,
  "exam": "M1-36-1",
  "stem": "Vector B, when added to the vector C = 3i + 4j yields a resultant vector R which is in the positive y direction and has a magnitude equal to that of C. What is the magnitude of B?",
  "options": [
   "3.2",
   "2,3",
   "3,9",
   "18"
  ],
  "correct": 0,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": false
 },
 {
  "id": "sabr-3.4-4",
  "unitId": "u3",
  "lessonId": "ch3-components",
  "section": "3.4",
  "page": 21,
  "exam": "M1-38-1",
  "stem": "Vector A has y-component Ay =+ 11 m. A makes an angle of 32° counterclockwise from the + y axis. The x-component Ax and the magnitude of A are:",
  "options": [
   "- 8.1m, 15.3 m",
   "6 m, 12.2 m",
   "6.9 m, 4.3 m",
   "- 6.9 m, 13 m"
  ],
  "correct": 3,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": false
 },
 {
  "id": "sabr-3.4-5",
  "unitId": "u3",
  "lessonId": "ch3-components",
  "section": "3.4",
  "page": 22,
  "exam": "M1-40-1",
  "stem": "If vector C is added to vector B , the result is -9i-8j. If B is subtracted from C, the result is 5i+4j. What is the direction of B?",
  "options": [
   "131°",
   "221°",
   "139°",
   "236°"
  ],
  "correct": 1,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": false
 },
 {
  "id": "sabr-3.4-6",
  "unitId": "u3",
  "lessonId": "ch3-components",
  "section": "3.4",
  "page": 23,
  "exam": "M1-40-2",
  "stem": "A person walks in the following pattern: 3.1 km north, then 2.4 km west, and finally 5.2 km south Calculate the distance and direction (due to + x axis) of the person at the final point?",
  "options": [
   "3.2 km, 41°",
   "2.3 km, 221°",
   "3.2 km, 221°",
   "0.3 km, 41°"
  ],
  "correct": 2,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": false
 },
 {
  "id": "sabr-3.4-7",
  "unitId": "u3",
  "lessonId": "ch3-components",
  "section": "3.4",
  "page": 24,
  "exam": "M1-40-2",
  "stem": "A small airplane leaves an airport and reached 215 km away in a direction making an angle of 22° east of due north. What are the values of XY coordinates of the plane?",
  "options": [
   "18 km, 99 km",
   "199 km, 81 km",
   "81 km, 99 km",
   "81 km, 199 km"
  ],
  "correct": 3,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": false
 },
 {
  "id": "sabr-3.4-8",
  "unitId": "u3",
  "lessonId": "ch3-components",
  "section": "3.4",
  "page": 25,
  "exam": "M1-42-1",
  "stem": "The magnitude and direction of a vector having an x component of 6.75 units and a y component of -4.3 units can be approximated by:",
  "options": [
   "5 units, 323°",
   "5 units, 37°",
   "3 units, 44.5°",
   "8 units, 327.5°"
  ],
  "correct": 3,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": false
 },
 {
  "id": "sabr-3.4-9",
  "unitId": "u3",
  "lessonId": "ch3-components",
  "section": "3.4",
  "page": 26,
  "exam": "M1-42-1",
  "stem": "Vector A has y-component Ay =+9.6 m. The vector A makes an angle of 32° counterclockwise from the + y-axis. The x-component Ax and the magnitude of A are:",
  "options": [
   "4i m, 14.3 m",
   "- 7i m, 13.7 m",
   "-10i m, 18.4 m",
   "- 6i m, 11.3 m"
  ],
  "correct": 3,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": false
 },
 {
  "id": "sabr-3.4-10",
  "unitId": "u3",
  "lessonId": "ch3-components",
  "section": "3.4",
  "page": 27,
  "exam": "M1-41-1",
  "stem": "Starting from one point, a man walks 25 km in a direction 30° south of west and then walks 30 km toward the north to a terminal point. His resultant direction is:",
  "options": [
   "71° N of W",
   "69° N of E",
   "51° W of N",
   "29° E of N"
  ],
  "correct": 2,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": false
 },
 {
  "id": "sabr-3.4-11",
  "unitId": "u3",
  "lessonId": "ch3-components",
  "section": "3.4",
  "page": 28,
  "exam": "M1-43-1",
  "stem": "23-If A = A1 + A2 + A3 + A4, lAl = 5.0m, and the x-component of the resultant vector is IA l = 3.0 m, then what is the angle that the resultant vector A makes with the positive x-axis? x",
  "options": [
   "12.7°",
   "53.1°",
   "78.7°",
   "60.0°"
  ],
  "correct": 1,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": false
 },
 {
  "id": "sabr-3.4-12",
  "unitId": "u3",
  "lessonId": "ch3-components",
  "section": "3.4",
  "page": 29,
  "exam": "M1-42-2",
  "stem": "Vector A has components Ax = 12 m and Ay = 5 m. The angle that vector A makes with the +x-axis is:",
  "options": [
   "22.6°",
   "12.6°",
   "32.6°",
   "2.6°"
  ],
  "correct": 0,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": false
 },
 {
  "id": "sabr-3.4-13",
  "unitId": "u3",
  "lessonId": "ch3-components",
  "section": "3.4",
  "page": 30,
  "exam": "M1-43-1",
  "stem": "IAI= 20.0 m, IBI= 40.0 m, and, ICI= 30.0 m, then what is the magnitude of the sum of these three vectors?",
  "options": [
   "56.4 m",
   "25.7m",
   "192.8 m",
   "72.6 m"
  ],
  "correct": 0,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": false
 },
 {
  "id": "sabr-3.4-14",
  "unitId": "u3",
  "lessonId": "ch3-components",
  "section": "3.4",
  "page": 31,
  "exam": "M1-43-1",
  "stem": "If A=2i+2j,and B=2i-4j ,then what is the angle that the sum vector (A + B ) makes with the positive x-axis?",
  "options": [
   "90°",
   "-19°",
   "-27 o",
   "42°"
  ],
  "correct": 2,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": false
 },
 {
  "id": "sabr-3.4-15",
  "unitId": "u3",
  "lessonId": "ch3-components",
  "section": "3.4",
  "page": 32,
  "exam": "M1-44-1",
  "stem": "If A = 12i-16j and B =-24i+20j are two vectors. The magnitude of the new vector C=2A-B is:",
  "options": [
   "30",
   "84",
   "71",
   "63"
  ],
  "correct": 2,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": false
 },
 {
  "id": "sabr-3.4-16",
  "unitId": "u3",
  "lessonId": "ch3-components",
  "section": "3.4",
  "page": 33,
  "exam": "M1-44-1",
  "stem": "Vector A directed with x-axis as shown in figure. If the magnitude of A is 3 cm. The y-component Ay of A is:",
  "options": [
   "3",
   "0",
   "7",
   "9"
  ],
  "correct": 1,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": true
 },
 {
  "id": "sabr-3.4-17",
  "unitId": "u3",
  "lessonId": "ch3-components",
  "section": "3.4",
  "page": 34,
  "exam": "M1-44-1",
  "stem": "Vector A has y-component Ay =+ 13 m. A makes an angle of 32° counterclockwise from the positive y-axis. The x-component Ax of A are:",
  "options": [
   "- 8.1m",
   "6 m",
   "8.1m",
   "- 6 m"
  ],
  "correct": 0,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": false
 },
 {
  "id": "sabr-3.4-18",
  "unitId": "u3",
  "lessonId": "ch3-components",
  "section": "3.4",
  "page": 35,
  "exam": "M1-44-3",
  "stem": "A man moves inside a forest by following these four consecutive displacements: 130 m North, 350 m northeast, 495 m west and 350 m southeast. His resultant displacement is:",
  "options": [
   "150 m",
   "130 m",
   "180 m",
   "160 m"
  ],
  "correct": 1,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": false
 },
 {
  "id": "sabr-3.4-19",
  "unitId": "u3",
  "lessonId": "ch3-components",
  "section": "3.4",
  "page": 36,
  "exam": "M1-44-3",
  "stem": "For which of the following vectors is the magnitude of the vector equal to one of the components of the vector?",
  "options": [
   "2 i+5j",
   "-2j",
   "2i-3j",
   "4i"
  ],
  "correct": 3,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": false
 },
 {
  "id": "sabr-3.4-20",
  "unitId": "u3",
  "lessonId": "ch3-components",
  "section": "3.4",
  "page": 37,
  "exam": "M1-44-3",
  "stem": "The magnitude, and diraction, for the vector A = -3.5i - 2.5j are receptively:",
  "options": [
   "6.2 & 120°",
   "4.3 & 216°",
   "6.2 & 160°",
   "4.3 & 48°"
  ],
  "correct": 1,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": false
 },
 {
  "id": "sabr-3.4-21",
  "unitId": "u3",
  "lessonId": "ch3-components",
  "section": "3.4",
  "page": 38,
  "exam": "M1-45-1",
  "stem": "Consider the vectors A = 3i -j and B = 7i - 11j. The vector C=A-2B is;",
  "options": [
   "-23i-11j",
   "-23i+22j",
   "-11i-11j",
   "-11i+21j"
  ],
  "correct": 3,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": false
 },
 {
  "id": "sabr-3.4-22",
  "unitId": "u3",
  "lessonId": "ch3-components",
  "section": "3.4",
  "page": 39,
  "exam": "M1-45-1",
  "stem": "The vector C has components (-1.5, -2.5). What is the value of the angle (in degrees) shown in the figure?",
  "options": [
   "71°",
   "31°",
   "34°",
   "29°"
  ],
  "correct": 1,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": true
 },
 {
  "id": "sabr-3.4-23",
  "unitId": "u3",
  "lessonId": "ch3-components",
  "section": "3.4",
  "page": 40,
  "exam": "M1-45-2",
  "stem": "Vector A has x and y components of - 8.7 cm and 15 cm, respectively; vector B has x and y components of 13.2 cm and -6.6 cm, respectively. If A-B+3C=0, the components of vector C are (in cm):",
  "options": [
   "3.2 i, -4.1j",
   "-3.6 i, 5.1j",
   "-6.7i, 4.1j",
   "7.3i, -7.2j"
  ],
  "correct": 3,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": false
 },
 {
  "id": "sabr-3.4-24",
  "unitId": "u3",
  "lessonId": "ch3-components",
  "section": "3.4",
  "page": 41,
  "exam": "M1-45-2",
  "stem": "Two vectors a and b in the shown Figure have equal magnitudes of 10 m. The magnitude of their vector sum is:",
  "options": [
   "16.90 m",
   "1.59 m",
   "12.18 m",
   "13.66 m"
  ],
  "correct": 2,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": true
 },
 {
  "id": "sabr-3.4-25",
  "unitId": "u3",
  "lessonId": "ch3-components",
  "section": "3.4",
  "page": 42,
  "exam": "M1-46-1",
  "stem": "A boy walks from O to P in four straight lines as shown in the diagram. Let A = 50 m, B = C = 100 m and D = 70 m. D is parallel to the y-axis. The magnitude of the boy's displacement as he travels from 0 to P is:",
  "options": [
   "12.8 m",
   "14.17 m",
   "16.4 m",
   "22.5 m"
  ],
  "correct": 1,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": true
 },
 {
  "id": "sabr-3.4-26",
  "unitId": "u3",
  "lessonId": "ch3-components",
  "section": "3.4",
  "page": 43,
  "exam": "M1-46-1",
  "stem": "Vector A has magnitude 8.0 and an x-component equal to (-5.0) and lies in the 3rd quadrant. What is its y-component?",
  "options": [
   "7.2",
   "6.2",
   "- 6.2",
   "- 7.2"
  ],
  "correct": 2,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": false
 },
 {
  "id": "sabr-3.4-27",
  "unitId": "u3",
  "lessonId": "ch3-components",
  "section": "3.4",
  "page": 44,
  "exam": "M1-38-1",
  "stem": "Person drives a truck along a route shown in the figure. the magnitude and direction of the resultant displacement are:",
  "options": [
   "7.8 km, 38°",
   "9.5 km, 30°",
   "12.2 km, 23°",
   "9.5 km, 44°"
  ],
  "correct": 1,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": true
 },
 {
  "id": "sabr-3.4-28",
  "unitId": "u3",
  "lessonId": "ch3-components",
  "section": "3.4",
  "page": 45,
  "exam": "F-44-1",
  "stem": "The two vectors: A = (i - 3j), B = (-5i + 10j) m The direction of the resultant vector R = A + B with the positive (+) x-axis is:",
  "options": [
   "45°",
   "60°",
   "120°",
   "280°"
  ],
  "correct": 2,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": false
 },
 {
  "id": "sabr-3.4-29",
  "unitId": "u3",
  "lessonId": "ch3-components",
  "section": "3.4",
  "page": 46,
  "exam": "F-44-1",
  "stem": "The magnitude and direction , for the vector A = -3.5i - 2.5j are respectively:",
  "options": [
   "6.2, 120°",
   "4.3, 216°",
   "6.2, 160°",
   "4.3, 48°"
  ],
  "correct": 1,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": false
 },
 {
  "id": "sabr-3.4-30",
  "unitId": "u3",
  "lessonId": "ch3-components",
  "section": "3.4",
  "page": 47,
  "exam": "F-43-2",
  "stem": "A boy runs 145 m in a direction 20° east of north and then 105 m in a direction 35° south of east. The magnitude of his displacement is:",
  "options": [
   "176 m",
   "95 m",
   "165 m",
   "155 m"
  ],
  "correct": 3,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": false
 },
 {
  "id": "sabr-3.4-31",
  "unitId": "u3",
  "lessonId": "ch3-components",
  "section": "3.4",
  "page": 48,
  "exam": "F-43-2",
  "stem": "A displacement vector r has a magnitude of 175 m and points at an angle of 50° relative to the positive x-axis. The x and y components of this vector are respectively:",
  "options": [
   "145 m, 117 m",
   "34 m, 56 m",
   "101 m, 90 m",
   "112 m, 134 m"
  ],
  "correct": 3,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": false
 },
 {
  "id": "sabr-3.4-32",
  "unitId": "u3",
  "lessonId": "ch3-components",
  "section": "3.4",
  "page": 49,
  "exam": "F-40-2",
  "stem": "A man moves inside a forest and makes four consecutive displacements as follows: 133 m North, 215 m northeast, 304 m west and 215 m southeast. His resultant displacement is:",
  "options": [
   "173 m",
   "113 m",
   "83 m",
   "133 m"
  ],
  "correct": 3,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": false
 },
 {
  "id": "sabr-3.4-33",
  "unitId": "u3",
  "lessonId": "ch3-components",
  "section": "3.4",
  "page": 50,
  "exam": "F-40-1",
  "stem": "A particle undergoes the following consecutive displacements: 3.5 m south, 8.2 m northeast, and 15 m west. The resultant displacement and its direction are:",
  "options": [
   "10.51 m, 133°",
   "9.48 m, 166°",
   "8.38 m, 122°",
   "5.32 m, 66°"
  ],
  "correct": 1,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": false
 },
 {
  "id": "sabr-3.4-34",
  "unitId": "u3",
  "lessonId": "ch3-components",
  "section": "3.4",
  "page": 51,
  "exam": "F-39-2",
  "stem": "The direction of the resultant of these three forces is:",
  "options": [
   "35°",
   "30°",
   "40°",
   "45° 30.0 N 20.0 N 20 30 65.0 N"
  ],
  "correct": 0,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": false
 },
 {
  "id": "sabr-3.4-35",
  "unitId": "u3",
  "lessonId": "ch3-components",
  "section": "3.4",
  "page": 52,
  "exam": "M1-40-1",
  "stem": "Vectors A and B are shown in the figure. Vector C is given by C = B - A. The magnitude of vector A is 16.0 units, and the magnitude of vector B is 7.00 units. What is the magnitude of vector C?",
  "options": [
   "9.53",
   "15.5",
   "16.2",
   "17.5"
  ],
  "correct": 2,
  "folder": "16lyvQRmZdS46BiToPGzgQ13q87_0pQfV",
  "figure": true
 },
 {
  "id": "sabr-4.1-1",
  "unitId": "u4",
  "lessonId": "ch4-2d-kinematics",
  "section": "4.1",
  "page": 7,
  "exam": "M1-36-1",
  "stem": "A person walks along a circular path of radius r = 5 m, around half of the circle. The magnitude of the displacement vector is:",
  "options": [
   "-2m",
   "7.1m",
   "5.5m",
   "10m"
  ],
  "correct": 3,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.1-2",
  "unitId": "u4",
  "lessonId": "ch4-2d-kinematics",
  "section": "4.1",
  "page": 8,
  "exam": "M1-36-2",
  "stem": "The position of a particle is given by: r = 3t i +2t j where t is in seconds and r is in 2 meters. The magnitude of v(t) at t=7 sec in ms is: -1",
  "options": [
   "15.2",
   "20.22",
   "16.22",
   "28.16"
  ],
  "correct": 3,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.1-3",
  "unitId": "u4",
  "lessonId": "ch4-2d-kinematics",
  "section": "4.1",
  "page": 9,
  "exam": "",
  "stem": "Car is moving with a velocity of m/s in the x-y plane. The magnitude of its velocity after 10 s is:",
  "options": [
   "43 m/s",
   "18 m/s",
   "35 m/s",
   "26m/s"
  ],
  "correct": 3,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.2-1",
  "unitId": "u4",
  "lessonId": "ch4-2d-kinematics",
  "section": "4.2",
  "page": 9,
  "exam": "M1-46-2",
  "stem": "Particle moves in the xy-plane with a constant acceleration of 4 m/s at an angle of 30° above the positive x-axis. If the particle's initial position is (0, 0) and its initial velocity is (2 m/s, 3 m/s), what is its velocity vector after 3 seconds? 2",
  "options": [
   "(16.6 m/s, 13.8 m/s)",
   "(12.4m/s, 9m/s)",
   "(14.5m/s, 11.7m/s)",
   "(15.3m/s, 12.2 m/s)"
  ],
  "correct": 1,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.2-2",
  "unitId": "u4",
  "lessonId": "ch4-2d-kinematics",
  "section": "4.2",
  "page": 10,
  "exam": "M1-46-2",
  "stem": "Two particles, A and B, start from the same point at the same time and move with constant accelerations. Particle A has an acceleration of 2 m/s in the positive x direction, while particle B has an acceleration of 3 m/s in the positive y-direction. Which particle will be farther from the origin after 5 seconds? 2 2",
  "options": [
   "Particle B",
   "It depends on the initial velocities of the particles",
   "Particle A",
   "They will be at the same distance"
  ],
  "correct": 0,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.2-3",
  "unitId": "u4",
  "lessonId": "ch4-2d-kinematics",
  "section": "4.2",
  "page": 11,
  "exam": "M1-42-1",
  "stem": "A particle moves in the xy plane with a constant acceleration given by a = -4j m/s . At t = 0, its position and velocity are 10i m and (-2i +8j) m/s, respectively. The distance from the origin to the particle at t = 2 s is: 2",
  "options": [
   "18 m",
   "27 m",
   "12 m",
   "10 m"
  ],
  "correct": 3,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.2-4",
  "unitId": "u4",
  "lessonId": "ch4-2d-kinematics",
  "section": "4.2",
  "page": 12,
  "exam": "M1-42-2",
  "stem": "At t = 0, a particle leaves the origin with a velocity of 9 m/s in the positive y direction and moves in the xy plane with a constant acceleration of a = (2i-4j) m/s At the instant the x coordinate of the particle is 16 m, then the velocity of the particle is: 2",
  "options": [
   "(8i-7j) m/s",
   "(8i+7j) m/s",
   "(7i-8j) m/s",
   "(7i+8j) m/s"
  ],
  "correct": 0,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.2-5",
  "unitId": "u4",
  "lessonId": "ch4-2d-kinematics",
  "section": "4.2",
  "page": 13,
  "exam": "M1-44-1",
  "stem": "A particle starts from the origin at t = 0 with a velocity of 6.0i m/s and moves in the x-y plane with a constant acceleration of (-2.0i + 4.0j) m/s At the instant the particle achieves its maximum positive x coordinate, how far is it from the origin? 2",
  "options": [
   "45.5 m",
   "36.4 m",
   "27.8 m",
   "20.1m"
  ],
  "correct": 3,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.2-6",
  "unitId": "u4",
  "lessonId": "ch4-2d-kinematics",
  "section": "4.2",
  "page": 14,
  "exam": "M1-44-3",
  "stem": "A particle moves in the xy plane, starting from the origin at t = 0 with an initial velocity having an x component of 18 m/s and a y component of -12 m/s. The particle experiences an acceleration in the x direction, given by ax = 3.0 m/s . Calculate the speed of the particle at t = 5.0 s 2",
  "options": [
   "35 m/s",
   "29 m/s",
   "23 m/s",
   "15 m/s"
  ],
  "correct": 0,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.2-7",
  "unitId": "u4",
  "lessonId": "ch4-2d-kinematics",
  "section": "4.2",
  "page": 15,
  "exam": "M1-45-2",
  "stem": "A particle moves in the xy plane with a constant acceleration given by A = -4j m/s . At 2 t = 0, its position and velocity are 10i m and (-4i + 8j) m/s respectively. What is the 2 distance from the origin to the particle at t = 2 s?",
  "options": [
   "8.24 m",
   "6.22 m",
   "5.56 m",
   "10.82 m"
  ],
  "correct": 0,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.2-8",
  "unitId": "u4",
  "lessonId": "ch4-2d-kinematics",
  "section": "4.2",
  "page": 16,
  "exam": "M1-46-1",
  "stem": "A particle moves in the xy-plane with a constant acceleration of 2.0 m/s in the positive 2 X-direction. If the particle's initial position is (0, 0) and its initial velocity is v = 3 i + 4 j, what is its position vector after 2.0 seconds (in m)?",
  "options": [
   "R = 7 i + 8 j",
   "R = 10 i + 12 j",
   "R = 7 i + 12 j",
   "R = 10 i + 8 j"
  ],
  "correct": 3,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.2-9",
  "unitId": "u4",
  "lessonId": "ch4-2d-kinematics",
  "section": "4.2",
  "page": 17,
  "exam": "",
  "stem": "At t = 0, a particle leaves the origin with a velocity of 9 m/s in the positive y direction and moves in the xy plane with a constant acceleration of (2i - 4j) m/s . At the instant the 2 x coordinate of the particle is 11.2 m, the speed of the particle is:",
  "options": [
   "8 m/s",
   "10m/s",
   "6 m/s",
   "4 m/s"
  ],
  "correct": 0,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.2-10",
  "unitId": "u4",
  "lessonId": "ch4-2d-kinematics",
  "section": "4.2",
  "page": 18,
  "exam": "M1-36-1",
  "stem": "A particle starts from the origin at t= 0 with a velocity of (16i-12j) m/s and moves in the x-y plane with a constant acceleration of a = (3.0i-6.0j) m/s . What is the speed of the 2 particle at t = 2.0 s?",
  "options": [
   "52 m/s",
   "39 m/s",
   "46 m/s",
   "33 m/s"
  ],
  "correct": 3,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.2-11",
  "unitId": "u4",
  "lessonId": "ch4-2d-kinematics",
  "section": "4.2",
  "page": 19,
  "exam": "M1-36-2",
  "stem": "Example of two dimension motion is :",
  "options": [
   "A car moving on a straight high way",
   "An athlete running on a 100 m long straight runway",
   "Under no air resistance, a ball dropped from the top of building.",
   "A bag dropped from an aircraft flying horizontally"
  ],
  "correct": 3,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.2-12",
  "unitId": "u4",
  "lessonId": "ch4-2d-kinematics",
  "section": "4.2",
  "page": 20,
  "exam": "",
  "stem": "At t = 0, a particle leaves the origin with a velocity of 5 m/s in the positive y direction. Its acceleration is given by a = (3 i - 2 j) m/s . At the instant the particle reaches its 2 maximum y coordinate how far is the particle from the origin?",
  "options": [
   "11 m",
   "14 m",
   "17 m",
   "7 m"
  ],
  "correct": 0,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.2-13",
  "unitId": "u4",
  "lessonId": "ch4-2d-kinematics",
  "section": "4.2",
  "page": 21,
  "exam": "F-43-2",
  "stem": "The x components of a spacecraft's initial velocity and acceleration are v = 22 m/s, ox and a = 24 m/s respectively. The corresponding y components are V = 14 m/s, and a = x 2 oy y 12 m/s . At time t = 7s, the magnitude of the spacecraft's final velocity is: 2",
  "options": [
   "123 m/s",
   "214 m/s",
   "76 m/s",
   "274 m/s"
  ],
  "correct": 1,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.2-14",
  "unitId": "u4",
  "lessonId": "ch4-2d-kinematics",
  "section": "4.2",
  "page": 22,
  "exam": "F-40-2",
  "stem": "At t = 0, a particle leaves the origin with a velocity of 7 i m/s and moves in the xy plane with a constant acceleration of (3i - 2j) m/s . At the instant the x coordinate of the 2 particle is 20 m, what is the speed of the particle?",
  "options": [
   "13.6 m/s",
   "16.2 m/s",
   "12.5m/s",
   "14.7m/s"
  ],
  "correct": 0,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.2-15",
  "unitId": "u4",
  "lessonId": "ch4-2d-kinematics",
  "section": "4.2",
  "page": 23,
  "exam": "F-39-2",
  "stem": "At t = 0, a particle moving in the xy plane with constant acceleration and has a velocity of v =(5i-3j) m/s at the origin. At t = 3 s, its velocity is given by v = (8i + 2j) m/s. i f The magnitude of the particle acceleration is:",
  "options": [
   "2.84 m/s2",
   "3.24 m/s2",
   "1.14 m/s2",
   "1.94 m/s2"
  ],
  "correct": 3,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.2-16",
  "unitId": "u4",
  "lessonId": "ch4-2d-kinematics",
  "section": "4.2",
  "page": 24,
  "exam": "F-37-2",
  "stem": "A particle starts from the origin at t = 0 with a velocity of (16i - 12j) m/s and moves in the xy plane with a constant acceleration of a = (3i-6j) m/s . The speed of the particle at t = 2 s is: 2",
  "options": [
   "52 m/s",
   "39 m/s",
   "46 m/s",
   "33 m/s"
  ],
  "correct": 3,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.2-17",
  "unitId": "u4",
  "lessonId": "ch4-2d-kinematics",
  "section": "4.2",
  "page": 25,
  "exam": "F-37-1",
  "stem": "At t = 0, a particle leaves the origin with a velocity of 5 m is in the positive y direction. Its acceleration is given by a = (5i- 2 j) m/s At the instant the particle reaches its 2 maximum y coordinate how far is the particle from the origin?",
  "options": [
   "11m",
   "14m",
   "17m",
   "7m"
  ],
  "correct": 2,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.3-1",
  "unitId": "u4",
  "lessonId": "ch4-projectile",
  "section": "4.3",
  "page": 17,
  "exam": "M1-46-2",
  "stem": "A projectile is launched with an initial velocity of 20 m/s at an angle of 30° above the horizontal. What is the maximum height reached by the projectile?",
  "options": [
   "15.5 m",
   "21.3 m",
   "11.1m",
   "5.1m"
  ],
  "correct": 3,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.3-2",
  "unitId": "u4",
  "lessonId": "ch4-projectile",
  "section": "4.3",
  "page": 18,
  "exam": "M1-46-2",
  "stem": "A firefighter, at a distance d = 50 m from a burning building, directs a stream of water from a fire hose at an angle = 30° above the horizontal (as in the Figure). If the initial speed of the water stream is 40 m/s, the height at which the water strike the building is:",
  "options": [
   "24.3 m",
   "18.7m",
   "5.6m",
   "31.2 m"
  ],
  "correct": 1,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": true
 },
 {
  "id": "sabr-4.3-3",
  "unitId": "u4",
  "lessonId": "ch4-projectile",
  "section": "4.3",
  "page": 19,
  "exam": "M1-40-2",
  "stem": "A motorcycle rider slides off the edge of a cliff. His velocity is horizontal, with a magnitude 9 m/s. Find the motorcycle's distance after 0.5 s it leaves the edge of the cliff.",
  "options": [
   "3.3 m",
   "-1.2 m",
   "5.6m",
   "4.7 m"
  ],
  "correct": 3,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.3-4",
  "unitId": "u4",
  "lessonId": "ch4-projectile",
  "section": "4.3",
  "page": 20,
  "exam": "M1-42-1",
  "stem": "A player hits a tennis ball into the air with an initial velocity of 32 m/s at 35° from the vertical. How fast is the ball moving at the highest point in its trajectory if air resistance is negligible?",
  "options": [
   "18.4 m/s",
   "21.8 m/s",
   "16.2 m/s",
   "12.6 m/s"
  ],
  "correct": 0,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.3-5",
  "unitId": "u4",
  "lessonId": "ch4-projectile",
  "section": "4.3",
  "page": 21,
  "exam": "M1-42-2",
  "stem": "As a projectile thrown upward moves in its parabolic path, its horizontal velocity component:",
  "options": [
   "Increase",
   "Decrease",
   "Increase and then decrease",
   "Remain constant"
  ],
  "correct": 3,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.3-6",
  "unitId": "u4",
  "lessonId": "ch4-projectile",
  "section": "4.3",
  "page": 22,
  "exam": "M1-42-2",
  "stem": "A man was trapped on the top of a burning building (building A in the Figure). To avoid death, he decided to run and jump horizontally to a safe building (building B). The safe building was 6.5 m horizontally away and 3 m lower. The minimum initial speed that allows the man to survive and reach the other building safely is:",
  "options": [
   "4.9 m/s",
   "7.1 m/s",
   "8.3 m/s",
   "12.6 m/s"
  ],
  "correct": 2,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": true
 },
 {
  "id": "sabr-4.3-7",
  "unitId": "u4",
  "lessonId": "ch4-projectile",
  "section": "4.3",
  "page": 23,
  "exam": "M1-43-1",
  "stem": "Two projectiles are launched at 100 m/s, the angle of elevation for the first being 30° and for the second 60°. Which of the following statements is correct?",
  "options": [
   "The projectiles do not have the same acceleration while in flight.",
   "Both projectiles have the same range.",
   "The first projectile has the lower speed at maximum altitude.",
   "The second projectile has the lower range."
  ],
  "correct": 1,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.3-8",
  "unitId": "u4",
  "lessonId": "ch4-projectile",
  "section": "4.3",
  "page": 24,
  "exam": "M1-43-1",
  "stem": "A ball is launched from ground level at 18.0 m/s at an angle of 36° above the horizontal. How far does it go before it is at ground level again?",
  "options": [
   "14 m",
   "31 m",
   "22 m",
   "86 m"
  ],
  "correct": 1,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.3-9",
  "unitId": "u4",
  "lessonId": "ch4-projectile",
  "section": "4.3",
  "page": 25,
  "exam": "M1-44-1",
  "stem": "The initial speed of a cannon ball is 0.30 km/s. If the ball is to strike a target that is at a horizontal distance of 3.0 km from the cannon, what is the time of flight for the ball?",
  "options": [
   "23.3 s",
   "18.5s",
   "10.1s",
   "8.1s"
  ],
  "correct": 2,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.3-10",
  "unitId": "u4",
  "lessonId": "ch4-projectile",
  "section": "4.3",
  "page": 26,
  "exam": "M1-44-1",
  "stem": "Rock is projected from the edge of the top of a building with an initial velocity of 12.2 m/s at an angle of 53° above the horizontal. The rock strikes the ground a horizontal distance of 25 m from the base of the building. Assume that the ground is level and that the side of the building is vertical. How tall is the building ?:",
  "options": [
   "15.5m",
   "18.3m",
   "23.5m",
   "8.1s"
  ],
  "correct": 2,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.3-11",
  "unitId": "u4",
  "lessonId": "ch4-projectile",
  "section": "4.3",
  "page": 27,
  "exam": "M1-44-1",
  "stem": "A projectile is thrown upward follow the parabolic path. At what position of the path the velocity and acceleration vectors are perpendicular to each other?",
  "options": [
   "No where",
   "Launching point",
   "While hitting the ground",
   "At the maximum height"
  ],
  "correct": 3,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.3-12",
  "unitId": "u4",
  "lessonId": "ch4-projectile",
  "section": "4.3",
  "page": 29,
  "exam": "M1-45-2",
  "stem": "Which of the following is NOT an example of accelerated motion:",
  "options": [
   "Vertical component of projectile",
   "None of these examples",
   "Circular motion",
   "Horizontal component of projectile"
  ],
  "correct": 3,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.3-13",
  "unitId": "u4",
  "lessonId": "ch4-projectile",
  "section": "4.3",
  "page": 30,
  "exam": "M1-45-2",
  "stem": "A ball is thrown horizontally from the top of a 20 m high hill. It strikes the ground at an angle of 45°. What was its initial horizontal velocity?",
  "options": [
   "40.8 m/s",
   "19.8 m/s",
   "28.8m/s",
   "32.8 m/s"
  ],
  "correct": 1,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.3-14",
  "unitId": "u4",
  "lessonId": "ch4-projectile",
  "section": "4.3",
  "page": 31,
  "exam": "M1-46-1",
  "stem": "A projectile is launched horizontally from a cliff with a speed of 20 m/s. If the cliff is 50 m high, how far horizontally will the projectile travel before hitting the ground?",
  "options": [
   "112 m",
   "77.5 m",
   "63.9 m",
   "213 m"
  ],
  "correct": 2,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.3-15",
  "unitId": "u4",
  "lessonId": "ch4-projectile",
  "section": "4.3",
  "page": 32,
  "exam": "M1-46-1",
  "stem": "A rifle is aimed horizontally at the center of a large target 100 m away. The bullet deviates from its horizontal path due to its weight. If the time to hit the target is 4 seconds, the magnitude of the velocity of the bullet when it's hit the target is:",
  "options": [
   "25.6m/s",
   "12.4 m/s",
   "32.8 m/s",
   "46.5 m/s"
  ],
  "correct": 3,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.3-16",
  "unitId": "u4",
  "lessonId": "ch4-projectile",
  "section": "4.3",
  "page": 33,
  "exam": "M1-35-2",
  "stem": "A rock is projected from the edge of the top of a building with an initial velocity of 12.2 m/s at an angle of 53° above the horizontal. The rock strikes the ground a horizontal distance of 23 m from the base of the building. The height of the building is:",
  "options": [
   "24.8 m",
   "18.5m",
   "15.7m",
   "21.5 m"
  ],
  "correct": 1,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.3-17",
  "unitId": "u4",
  "lessonId": "ch4-projectile",
  "section": "4.3",
  "page": 34,
  "exam": "M1-36-1",
  "stem": "A projectile is thrown from the top of a building with an initial velocity of 30 m/s in the horizontal direction. If the top of the building is 30 m above the ground, how fast (speed) will the projectile be moving just before it strikes the ground?",
  "options": [
   "35 m/s",
   "39 m/s",
   "31 m/s",
   "43m/s"
  ],
  "correct": 1,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.3-18",
  "unitId": "u4",
  "lessonId": "ch4-projectile",
  "section": "4.3",
  "page": 35,
  "exam": "M1-36-1",
  "stem": "In a projectile motion what would be the launching angle at which the horizontal range is maximum.",
  "options": [
   "15°",
   "30°",
   "45°",
   "60°"
  ],
  "correct": 2,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.3-19",
  "unitId": "u4",
  "lessonId": "ch4-projectile",
  "section": "4.3",
  "page": 37,
  "exam": "M1-36-2",
  "stem": "A particle thrown upward moves in its parabolic path. At what point along its path are the velocity and acceleration vectors for the particle perpendicular to each other.",
  "options": [
   "The launching point",
   "The landing point",
   "The highest point",
   "No where"
  ],
  "correct": 2,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.3-20",
  "unitId": "u4",
  "lessonId": "ch4-projectile",
  "section": "4.3",
  "page": 38,
  "exam": "M1-36-2",
  "stem": "Projectile projected with velocity 30m/s so that the horizontal range is 60 m. (Take g =10 m/s ). The angle of projection is: 2",
  "options": [
   "15°",
   "21°",
   "32°",
   "39°"
  ],
  "correct": 1,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.3-21",
  "unitId": "u4",
  "lessonId": "ch4-projectile",
  "section": "4.3",
  "page": 39,
  "exam": "M1-38-1",
  "stem": "Suppose you are driving in an open top car. The car is moving to the right at a constant velocity (as shown in the figure), you point a gun straight upward and fire it. In the absence of air resistance, the bullet will land:",
  "options": [
   "In the gun barrel (اﻟﻔﻮﻫﺔ)",
   "Ahead of you",
   "None of those",
   "Behind you"
  ],
  "correct": 0,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": true
 },
 {
  "id": "sabr-4.3-22",
  "unitId": "u4",
  "lessonId": "ch4-projectile",
  "section": "4.3",
  "page": 40,
  "exam": "M1-36-2",
  "stem": "A football player kicks a ball at an angle of 30° with an initial speed of 60 m/s. Assume that the ball travels in a vertical plane, the time at which the ball reaches the highest point is:",
  "options": [
   "2.7s",
   "3.1s",
   "3.6 s",
   "4.0 s"
  ],
  "correct": 1,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.3-23",
  "unitId": "u4",
  "lessonId": "ch4-projectile",
  "section": "4.3",
  "page": 41,
  "exam": "M1-44-3",
  "stem": "A skier leaves the ramp of a ski jump with a velocity of 10 m/s, 15° above the horizontal, as in Figure. The slope is inclined at 50°, and air resistance is negligible. The distance from the ramp to where the jumper lands is:",
  "options": [
   "34.9 m",
   "62.3 m",
   "71.6 m",
   "43.2 m"
  ],
  "correct": 3,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": true
 },
 {
  "id": "sabr-4.3-24",
  "unitId": "u4",
  "lessonId": "ch4-projectile",
  "section": "4.3",
  "page": 42,
  "exam": "",
  "stem": "A ball is thrown with a speed of 5 m/s at an angle of 30° to the horizontal. The maximum height the ball can reach is:",
  "options": [
   "0.31 m",
   "1.5m",
   "0.80 m",
   "2.1m"
  ],
  "correct": 0,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.3-25",
  "unitId": "u4",
  "lessonId": "ch4-projectile",
  "section": "4.3",
  "page": 43,
  "exam": "",
  "stem": "Suppose you are running forwards with constant velocity and you wish to throw a ball such that you can catch it as it comes back down. In what direction should you throw the ball relative to you?",
  "options": [
   "In the horizontal direction",
   "At an angle 45° above the horizontal",
   "Straight upwards",
   "At an angle 30° above the horizontal"
  ],
  "correct": 2,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.3-26",
  "unitId": "u4",
  "lessonId": "ch4-projectile",
  "section": "4.3",
  "page": 44,
  "exam": "M1-38-1",
  "stem": "An archer shoots an arrow horizontally from a top of a tower of height 78.4 m. The arrow hits the ground at a horizontal distance of 100 m from the bottom of the tower. The speed of the arrow just before it hits the ground is:",
  "options": [
   "56.0 m/s",
   "39.6 m/s",
   "47.4 m/s",
   "46.5 m/s"
  ],
  "correct": 3,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.3-27",
  "unitId": "u4",
  "lessonId": "ch4-projectile",
  "section": "4.3",
  "page": 45,
  "exam": "M1-44-3",
  "stem": "The airplane, shown in the Figure, is in level flight at an altitude of 0.50 km and a speed of 150 km/h. At what distance d should it release a heavy bomb to hit the target X?",
  "options": [
   "307 m",
   "295 m",
   "152 m",
   "421 m"
  ],
  "correct": 3,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": true
 },
 {
  "id": "sabr-4.3-28",
  "unitId": "u4",
  "lessonId": "ch4-projectile",
  "section": "4.3",
  "page": 46,
  "exam": "M1-45-1",
  "stem": "The maximum range of a projectile (R ) occurs when it is launched at an angle of max 45.0°, R will be given then by: max",
  "options": [
   "2v /g 2 i",
   "V /2g i 2",
   "V /g i 2",
   "V/g i"
  ],
  "correct": 2,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.3-29",
  "unitId": "u4",
  "lessonId": "ch4-projectile",
  "section": "4.3",
  "page": 47,
  "exam": "",
  "stem": "The initial speed of a cannon ball is 0.2 km/s. If the ball is to strike a target that is at a horizontal distance of 3 km from the cannon, the minimum time of flight for the ball is:",
  "options": [
   "14.3 s",
   "15.1s",
   "16.3 s",
   "10.3 s"
  ],
  "correct": 2,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.3-30",
  "unitId": "u4",
  "lessonId": "ch4-projectile",
  "section": "4.3",
  "page": 48,
  "exam": "F-46-1",
  "stem": "Ignoring air resistance, the horizontal component of projectile's velocity:",
  "options": [
   "Remain constant.",
   "Is zero.",
   "Continuously increase.",
   "Continuously decrease."
  ],
  "correct": 0,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.3-31",
  "unitId": "u4",
  "lessonId": "ch4-projectile",
  "section": "4.3",
  "page": 49,
  "exam": "F-46-1",
  "stem": "If the speed of projectile at its maximum height is half its initial speed. The angle of projectile is:",
  "options": [
   "15°",
   "45°",
   "25°",
   "60°"
  ],
  "correct": 3,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.3-32",
  "unitId": "u4",
  "lessonId": "ch4-projectile",
  "section": "4.3",
  "page": 50,
  "exam": "F-46-1",
  "stem": "A projectile is fired from ground level with an initial velocity that has a vertical component of 20 m/s and horizontal component of 30 m/s. Then, the distance from launching to landing points is:",
  "options": [
   "60.1 m",
   "40.5m",
   "122.4 m",
   "80.9 m"
  ],
  "correct": 2,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.3-33",
  "unitId": "u4",
  "lessonId": "ch4-projectile",
  "section": "4.3",
  "page": 51,
  "exam": "F-44-1",
  "stem": "The magnitude of the velocity of a projectile at its maximum height is equal to:",
  "options": [
   "The x component of its initial velocity.",
   "The y component of its initial velocity.",
   "Its initial velocity.",
   "Zero"
  ],
  "correct": 0,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.3-34",
  "unitId": "u4",
  "lessonId": "ch4-projectile",
  "section": "4.3",
  "page": 52,
  "exam": "F-44-1",
  "stem": "A rescue plane travelling horizontally at 40 m/s dropped a package which landed on the ground 200 m in front of the point of release. What is the height of the plane from the point of release to the ground?",
  "options": [
   "122.5m",
   "200.6 m",
   "50.5 m",
   "12.6 m"
  ],
  "correct": 0,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.3-35",
  "unitId": "u4",
  "lessonId": "ch4-projectile",
  "section": "4.3",
  "page": 53,
  "exam": "F-43-2",
  "stem": "A football player kicks a ball at an angle = 40° above the horizontal axis. If the initial speed of the ball is 22 m/s, the maximum height that the ball reach is:",
  "options": [
   "25 m",
   "20 m",
   "10 m",
   "15 m"
  ],
  "correct": 2,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.3-36",
  "unitId": "u4",
  "lessonId": "ch4-projectile",
  "section": "4.3",
  "page": 54,
  "exam": "F-40-2",
  "stem": "An astronaut on a strange planet finds that he can jump a maximum horizontal distance of 15 m. If his initial speed is 3 m/s, what is the free-fall acceleration on the planet in m/s ? 2",
  "options": [
   "3.3",
   "2.4",
   "4.3",
   "0.6"
  ],
  "correct": 3,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.3-37",
  "unitId": "u4",
  "lessonId": "ch4-projectile",
  "section": "4.3",
  "page": 55,
  "exam": "F-40-1",
  "stem": "A plane is traveling horizontally at 30 m/s and 100 m above the ground. If the plane drops a package, where does the package strike the ground relative to the point at which it is released?",
  "options": [
   "196.5 m",
   "135.5 m",
   "180.8 m",
   "311.2 m 100 m"
  ],
  "correct": 1,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.3-38",
  "unitId": "u4",
  "lessonId": "ch4-projectile",
  "section": "4.3",
  "page": 56,
  "exam": "F-39-2",
  "stem": "Two projectiles are launched at 100 m/s, the angle of elevation for the first being 20°and for the second 70°. Which of the following statements is correct?",
  "options": [
   "The projectiles do not have the same acceleration while in flight.",
   "The first projectile has the lower speed at maximum altitude.",
   "Both projectiles have the same range.",
   "The first projectile has the lower range."
  ],
  "correct": 2,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.3-39",
  "unitId": "u4",
  "lessonId": "ch4-projectile",
  "section": "4.3",
  "page": 57,
  "exam": "F-37-2",
  "stem": "A rock is projected from the edge of the top of a building with an initial velocity of 12.2 m/s at an angle of 53° above the horizontal. The rock strikes the ground a horizontal distance of 25 m from the base of the building. The height of the building is:",
  "options": [
   "18.9 m",
   "25.3 m",
   "29.6 m",
   "23.6 m"
  ],
  "correct": 3,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.3-40",
  "unitId": "u4",
  "lessonId": "ch4-projectile",
  "section": "4.3",
  "page": 58,
  "exam": "F-37-1",
  "stem": "The initial speed of a cannon ball is 0.2 km/s. If the ball is to strike a target that is at a horizontal distance of 2.5 km from the cannon, the minimum time of flight for the ball is:",
  "options": [
   "14.3 s",
   "15.1s",
   "16.3 s",
   "13.2 s"
  ],
  "correct": 3,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.4-1",
  "unitId": "u4",
  "lessonId": "ch4-circular",
  "section": "4.4",
  "page": 8,
  "exam": "M1-46-2",
  "stem": "A race car moving with a constant speed of 60 m/s completes one lap around a circular track in 50 s. What is the magnitude of the acceleration of the race car in m/s ? 2",
  "options": [
   "7.5",
   "2.5",
   "3.4",
   "5.4"
  ],
  "correct": 0,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.4-2",
  "unitId": "u4",
  "lessonId": "ch4-circular",
  "section": "4.4",
  "page": 9,
  "exam": "M1-40-2",
  "stem": "A jet is flying at 134.1 m/s and then makes a turn along a circular path. What is the radius of the circle to produce a centripetal acceleration of 1g (m/s )? 2",
  "options": [
   "1.8 km",
   "0.55 km",
   "9.8 km",
   "13.7 km"
  ],
  "correct": 0,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.4-3",
  "unitId": "u4",
  "lessonId": "ch4-circular",
  "section": "4.4",
  "page": 10,
  "exam": "M1-40-2",
  "stem": "If an object travels at a constant speed in a circular path, the acceleration of the object:",
  "options": [
   "Increases by decreasing the radius of the circle.",
   "In the same direction as the velocity of the object.",
   "Decreases by decreasing the radius of the circle.",
   "Zero."
  ],
  "correct": 0,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.4-4",
  "unitId": "u4",
  "lessonId": "ch4-circular",
  "section": "4.4",
  "page": 11,
  "exam": "M1-42-1",
  "stem": "A particle moves in a circular path of radius r with speed v. It then increases its speed to 2v while traveling along the same circular path. By what factor has the period (T: time for one revolution) of the particle changed?",
  "options": [
   "5",
   "0.25",
   "2",
   "0.5"
  ],
  "correct": 3,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.4-5",
  "unitId": "u4",
  "lessonId": "ch4-circular",
  "section": "4.4",
  "page": 12,
  "exam": "M1-42-1",
  "stem": "If a satellite moves with constant speed in a perfectly circular orbit around the earth, what is the direction of the acceleration of the satellite?",
  "options": [
   "In the forward direction",
   "In the backward direction",
   "Outward away from the earth",
   "Inward toward the earth"
  ],
  "correct": 3,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.4-6",
  "unitId": "u4",
  "lessonId": "ch4-circular",
  "section": "4.4",
  "page": 13,
  "exam": "M1-43-1",
  "stem": "An object moving at a constant speed requires 6.0 sec to go once around a circle with a diameter of 4.0 m. What is the magnitude of the centripetal acceleration of the particle during this time?",
  "options": [
   "2.2 m/s2",
   "3.3 m/s2",
   "3.9 m/s2",
   "4.4 m/s2"
  ],
  "correct": 0,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.4-7",
  "unitId": "u4",
  "lessonId": "ch4-circular",
  "section": "4.4",
  "page": 14,
  "exam": "M1-43-1",
  "stem": "A car travels around an oval racetrack at constant speed. The car is accelerating:",
  "options": [
   "At all points except B and D",
   "At all points except A and C",
   "Everywere",
   "Nowere"
  ],
  "correct": 1,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.4-8",
  "unitId": "u4",
  "lessonId": "ch4-circular",
  "section": "4.4",
  "page": 16,
  "exam": "M1-45-2",
  "stem": "A particle moves along a path with constant magnitude and changes in direction of the vector velocity. In which of the following cases are its acceleration and velocity vectors perpendicular everywhere along the path?",
  "options": [
   "The path is a parabola",
   "The path is straight",
   "The path is circular",
   "Never"
  ],
  "correct": 2,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.4-9",
  "unitId": "u4",
  "lessonId": "ch4-circular",
  "section": "4.4",
  "page": 17,
  "exam": "M1-46-1",
  "stem": "A particle moves at a constant speed in a circular path with a radius of 2.06 cm. If the particle makes four revolutions each second, what is the magnitude of its acceleration in m/s ? 2",
  "options": [
   "20",
   "18",
   "13",
   "14"
  ],
  "correct": 2,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.4-10",
  "unitId": "u4",
  "lessonId": "ch4-circular",
  "section": "4.4",
  "page": 18,
  "exam": "M1-36-1",
  "stem": "The false statement in case of a uniform circular motion is",
  "options": [
   "The velocity is changing",
   "The acceleration is constant",
   "Velocity vector and acceleration vector are perpendicular",
   "Acceleration is radial or centripetal"
  ],
  "correct": 1,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.4-11",
  "unitId": "u4",
  "lessonId": "ch4-circular",
  "section": "4.4",
  "page": 19,
  "exam": "M1-36-2",
  "stem": "The example, where the velocity is changing while the speed remains constant is",
  "options": [
   "Uniform motion in straight line",
   "It is impossible",
   "Projectile motion",
   "Uniform circular motion"
  ],
  "correct": 3,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.4-12",
  "unitId": "u4",
  "lessonId": "ch4-circular",
  "section": "4.4",
  "page": 20,
  "exam": "M1-36-2",
  "stem": "A particle moves in a circular path of radius r with speed v. it then increases its speed to 3v while travelling along the same circular path. The centripetal acceleration of the particle has changed by a factor of",
  "options": [
   "0.25",
   "0.5",
   "2",
   "9"
  ],
  "correct": 3,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.4-13",
  "unitId": "u4",
  "lessonId": "ch4-circular",
  "section": "4.4",
  "page": 22,
  "exam": "F-44-1",
  "stem": "A satellite moving in a circular orbit 2000 km above earth. The earth radius is 6.4x10 m and the orbital speed of the satellite is 611 m/s. The centripetal acceleration of the satellite in m/s is: 6 2",
  "options": [
   "0.044",
   "0.2",
   "0.06",
   "7.3"
  ],
  "correct": 0,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.5-1",
  "unitId": "u4",
  "lessonId": "ch4-circular",
  "section": "4.5",
  "page": 5,
  "exam": "M1-45-1",
  "stem": "The tangential acceleration is affected by changes in:",
  "options": [
   "Direction",
   "Distance",
   "Timc",
   "Specd"
  ],
  "correct": 3,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.5-2",
  "unitId": "u4",
  "lessonId": "ch4-circular",
  "section": "4.5",
  "page": 6,
  "exam": "M1-46-2",
  "stem": "The speed of a particle moving in a circle 2 m in radius increases at the constant rate of 4.4 m/s .At an instant when the magnitude of the total acceleration is 6 m/s , what is the speed of the particle? 2 2",
  "options": [
   "1.4 m/s",
   "4.2 m/s",
   "2.9 m/s",
   "3.8 m/s"
  ],
  "correct": 2,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.5-3",
  "unitId": "u4",
  "lessonId": "ch4-circular",
  "section": "4.5",
  "page": 7,
  "exam": "M1-42-1",
  "stem": "A car moves at a constant acceleration of 0.6 m/s parallel to a roadway. The car passes over a rise in the roadway, the top of the rise is shaped like a circle of radius 20 m. At the moment the car is at the top of the rise its speed is 4 m/s, the magnitude of the total acceleration in m/s is: 2 2",
  "options": [
   "2",
   "1",
   "4",
   "5"
  ],
  "correct": 1,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.5-4",
  "unitId": "u4",
  "lessonId": "ch4-circular",
  "section": "4.5",
  "page": 9,
  "exam": "M1-43-1",
  "stem": "A particle moves along a circular path having a radius of 2.0 m. At an instant when the speed of the particle is equal to 3.0 m/s and changing at the rate of 5.0 m/s , what is the magnitude of the total acceleration of the particle in m/s ? 2 2",
  "options": [
   "9.5",
   "6.0",
   "5.4",
   "6.7"
  ],
  "correct": 3,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.5-5",
  "unitId": "u4",
  "lessonId": "ch4-circular",
  "section": "4.5",
  "page": 11,
  "exam": "M1-44-1",
  "stem": "A particle is moving in a circle with 2.0 m in radius. If the tangential acceleration is 4.4 m/s and the total acceleration is 6.0 m/s , then the speed of the particle is: 2 2",
  "options": [
   "6.2 m/s",
   "1.1m/s",
   "2.9 m/s",
   "3.5m/s"
  ],
  "correct": 2,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.5-6",
  "unitId": "u4",
  "lessonId": "ch4-circular",
  "section": "4.5",
  "page": 12,
  "exam": "M1-44-3",
  "stem": "A car is moving in a horizontally circular path of radius equal to 25 m. If the car has a tangential acceleration of 2 m/s , and its velocity at this moment is 10 m/s then its total acceleration in m/s is: 2 2",
  "options": [
   "3.4",
   "5.4",
   "4.5",
   "2.5"
  ],
  "correct": 2,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": false
 },
 {
  "id": "sabr-4.5-7",
  "unitId": "u4",
  "lessonId": "ch4-circular",
  "section": "4.5",
  "page": 13,
  "exam": "M1-38-1",
  "stem": "A particle is moving clockwise in a circle of radius 2.5 m with acceleration a= 10 m/s (see the figure). The speed of the particle and its tangential acceleration respectively are: 2",
  "options": [
   "4.7 m/s, 5 m/s2",
   "6.6 m/s, 10 m/s2",
   "4.7 m/s, 3.4 m/s2",
   "5.7 m/s, 8.7 m/s2"
  ],
  "correct": 1,
  "folder": "13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk",
  "figure": true
 },
 {
  "id": "sabr-5.1-1",
  "unitId": "u5",
  "lessonId": "ch5-newton-laws",
  "section": "5.1",
  "page": 14,
  "exam": "M2-37-2",
  "stem": "A thrown stone hits a window, but does not break it. Instead, it reverses its direction and ends up on the ground below the window. In this case:",
  "options": [
   "The force of the stone on the glass > the force of the glass on the stone.",
   "The force of the stone on the glass = the force of the glass on the stone.",
   "The force of the stone on the glass < the force of the glass on the stone.",
   "The force of the stone on the glass ≤ the force of the glass on the stone."
  ],
  "correct": 1,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.1-2",
  "unitId": "u5",
  "lessonId": "ch5-newton-laws",
  "section": "5.1",
  "page": 15,
  "exam": "M2-35-1",
  "stem": "An object rests upon an inclined plane. If the angle of incline is increased, then the normal force",
  "options": [
   "Increases",
   "Decreases",
   "Remains constant",
   "Equals weight"
  ],
  "correct": 1,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.1-3",
  "unitId": "u5",
  "lessonId": "ch5-newton-laws",
  "section": "5.1",
  "page": 16,
  "exam": "M2-46-2",
  "stem": "A student is pushing a book with a force F against a vertical wall. If the book mass is m, the magnitude of the normal force from the wall on the book is:",
  "options": [
   "F",
   "F + mg",
   "F - mg",
   "Mgt"
  ],
  "correct": 0,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.1-4",
  "unitId": "u5",
  "lessonId": "ch5-newton-laws",
  "section": "5.1",
  "page": 17,
  "exam": "M2-36-1",
  "stem": "According to the law of inertia, if the net force acting on a moving object is zero, the object will:",
  "options": [
   "Continue moving with constant velocity",
   "Change the direction of its motion",
   "Accelerate uniformly",
   "Slow down and stop"
  ],
  "correct": 0,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.1-5",
  "unitId": "u5",
  "lessonId": "ch5-newton-laws",
  "section": "5.1",
  "page": 18,
  "exam": "M2-46-1",
  "stem": "What happens to an object at rest according to Newton's First Law?",
  "options": [
   "It remains at rest unless acted upon by an external force.",
   "It starts moving on its own after some time.",
   "It accelerates in the absence of force.",
   "It moves with constant speed."
  ],
  "correct": 0,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.1-6",
  "unitId": "u5",
  "lessonId": "ch5-newton-laws",
  "section": "5.1",
  "page": 19,
  "exam": "M2-45-2",
  "stem": "The apparent weight of a fish in an elevator is greatest when the elevator:",
  "options": [
   "Moves upward at constant velocity",
   "Moves downward at constant velocity",
   "Accelerates downward",
   "Accelerates upward"
  ],
  "correct": 3,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.1-7",
  "unitId": "u5",
  "lessonId": "ch5-newton-laws",
  "section": "5.1",
  "page": 20,
  "exam": "M2-45-2",
  "stem": "If the only forces acting on a 2 kg mass are F = (3i-8j) N and F2 = (5i+3j) N, what is the magnitude of the acceleration of the particle in m/s ? 2",
  "options": [
   "4.7",
   "6.3",
   "8.2",
   "7.7"
  ],
  "correct": 0,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.1-8",
  "unitId": "u5",
  "lessonId": "ch5-newton-laws",
  "section": "5.1",
  "page": 21,
  "exam": "M2-40-2",
  "stem": "Which of the following statements is most correct ?",
  "options": [
   "It is possible for an object to have motion in the absence of forces on the object.",
   "It is possible to have forces on an object in the absence of motion of the object.",
   "Neither A nor B is correct.",
   "Both A and B are correct."
  ],
  "correct": 3,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.1-9",
  "unitId": "u5",
  "lessonId": "ch5-newton-laws",
  "section": "5.1",
  "page": 22,
  "exam": "M2-41-1",
  "stem": "The forces F1 and F2 act on a 5.00 kg object in fig F1 = 20N, F2 = 15N find the acceleration and direction:",
  "options": [
   "30.4m/s , 25 3 2 °",
   "6.1m/s , 25.3 2 O",
   "30.4m/s , 64.7 2 °",
   "None"
  ],
  "correct": 2,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.1-10",
  "unitId": "u5",
  "lessonId": "ch5-newton-laws",
  "section": "5.1",
  "page": 23,
  "exam": "M2-45-1",
  "stem": "A student whose weight is 600 N is standing on the ground. The force the ground exerts on him is:",
  "options": [
   "More than 600 N",
   "Less than 600 N",
   "Equal to 600 N",
   "None of these"
  ],
  "correct": 2,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.1-11",
  "unitId": "u5",
  "lessonId": "ch5-newton-laws",
  "section": "5.1",
  "page": 24,
  "exam": "M2-45-1",
  "stem": "As shown in the figure, two forces act on an 8 kg mass. If F1 = 18 N and F2 = 12 N, the acceleration magnitude of the mass is:",
  "options": [
   "13.04 m/s2",
   "26.15 m/s2",
   "3.26 m/s2",
   "6.52 m/s2"
  ],
  "correct": 3,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": true
 },
 {
  "id": "sabr-5.1-12",
  "unitId": "u5",
  "lessonId": "ch5-newton-laws",
  "section": "5.1",
  "page": 25,
  "exam": "",
  "stem": "A race car travels 40 m/s around a banked (45° with the horizontal) circular (radius = 0.20 km) track. The magnitude of the resultant force on the 60 kg driver is:",
  "options": [
   "680 N",
   "640 N",
   "420 N",
   "480 N"
  ],
  "correct": 2,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.1-13",
  "unitId": "u5",
  "lessonId": "ch5-newton-laws",
  "section": "5.1",
  "page": 26,
  "exam": "",
  "stem": "A pilot of mass 75 kg flying in a vertical circle is weightless at the top of the circle. If his speed at the top of the circle is 60 m/s, the radius of the circle is:",
  "options": [
   "218.1m",
   "255.1m",
   "367.3 m",
   "394.2 m"
  ],
  "correct": 0,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.1-14",
  "unitId": "u5",
  "lessonId": "ch5-newton-laws",
  "section": "5.1",
  "page": 27,
  "exam": "",
  "stem": "A 1.5 kg has a velocity of 5j m/s at t = 0, It is accelerated at a constant rate for five seconds after which it has a velocity of (6i + 12j) m/s. What is the magnitude of the resultant force acting on the object during this time interval?",
  "options": [
   "2.77 N",
   "4.61 N",
   "1.92 N",
   "5.35 N"
  ],
  "correct": 2,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.1-15",
  "unitId": "u5",
  "lessonId": "ch5-newton-laws",
  "section": "5.1",
  "page": 28,
  "exam": "M2-41-1",
  "stem": "You push an object, initially at rest, across a frictionless floor with constant force for time interval t, resulting in a final speed of v for the object. You repeat the experiment, but with a force that is twice as large. What time interval in now required to reach the same final speed v?",
  "options": [
   "4t",
   "2t",
   "T/2",
   "None"
  ],
  "correct": 1,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.1-16",
  "unitId": "u5",
  "lessonId": "ch5-newton-laws",
  "section": "5.1",
  "page": 29,
  "exam": "",
  "stem": "Suppose a truck loaded with sand accelerates along a highway. If the driving force on the truck remains constant, what happens to the truck's acceleration if its trailer leaks sand at a constant rate through a hole in its bottom?",
  "options": [
   "Remains constant",
   "Increases",
   "Decreases",
   "Depends on friction"
  ],
  "correct": 3,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.1-17",
  "unitId": "u5",
  "lessonId": "ch5-newton-laws",
  "section": "5.1",
  "page": 30,
  "exam": "",
  "stem": "......... measures an object's tendency to resist changing its motion.",
  "options": [
   "Air resistance",
   "Gravity",
   "Reference motion",
   "Inertia"
  ],
  "correct": 1,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.1-18",
  "unitId": "u5",
  "lessonId": "ch5-newton-laws",
  "section": "5.1",
  "page": 31,
  "exam": "F-46-1",
  "stem": "In Newton's third law, the action and the reaction:",
  "options": [
   "Have the same direction and act on the same body.",
   "Have opposite directions and act on two different bodies.",
   "Have opposite directions and act on the same body.",
   "Have the same direction and act on two different bodies."
  ],
  "correct": 1,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.1-19",
  "unitId": "u5",
  "lessonId": "ch5-newton-laws",
  "section": "5.1",
  "page": 32,
  "exam": "F-45-1",
  "stem": "Block of mass m rests on the floor of an elevator that is moving upward at constant speed. What is the relationship between the force due to gravity and the normal force on the block?",
  "options": [
   "N > mg",
   "N = mg",
   "N< mg",
   "N= 0"
  ],
  "correct": 3,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.1-20",
  "unitId": "u5",
  "lessonId": "ch5-newton-laws",
  "section": "5.1",
  "page": 33,
  "exam": "F-45-1",
  "stem": "A 3 kg object is moving in a plane, with its x and y coordinates given by x = 5t - 1 and y = 3t + 2, where x and y are in meters and t is in seconds. Find the magnitude of the net force acting on this object at t = 2 s: 2 3",
  "options": [
   "105 N",
   "108 N",
   "116 N",
   "112 N"
  ],
  "correct": 3,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.1-21",
  "unitId": "u5",
  "lessonId": "ch5-newton-laws",
  "section": "5.1",
  "page": 34,
  "exam": "F-44-1",
  "stem": "A 3 kg object undergoes an acceleration given by a = 1.86i + 5j m/s Find the resultant 2 magnitude of the force:",
  "options": [
   "Zero",
   "7.5N",
   "22 N",
   "16 N"
  ],
  "correct": 1,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.1-22",
  "unitId": "u5",
  "lessonId": "ch5-newton-laws",
  "section": "5.1",
  "page": 35,
  "exam": "F-44-1",
  "stem": "If an object moves with a varying velocity, this phenomenon is correlated to Newton's .... Law:",
  "options": [
   "First",
   "Second",
   "Third",
   "None"
  ],
  "correct": 2,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.1-23",
  "unitId": "u5",
  "lessonId": "ch5-newton-laws",
  "section": "5.1",
  "page": 36,
  "exam": "F-37-2",
  "stem": "An object moving at a constant velocity must:",
  "options": [
   "Have not any force of gravity on it",
   "Have a net force on it.",
   "Have zero net force on it",
   "None"
  ],
  "correct": 1,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.1-24",
  "unitId": "u5",
  "lessonId": "ch5-newton-laws",
  "section": "5.1",
  "page": 37,
  "exam": "F-37-2",
  "stem": "A net force F acts on a mass m and produces an acceleration a. The acceleration results if a net force 5 F acts on mass 6 m is:",
  "options": [
   "30a",
   "0.83a",
   "6a",
   "5a"
  ],
  "correct": 2,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.1-25",
  "unitId": "u5",
  "lessonId": "ch5-newton-laws",
  "section": "5.1",
  "page": 38,
  "exam": "F-44-1",
  "stem": "A 3 kg object is moving in a plane, with its x and y coordinates given by x = 5t - 1 and y = 3t + 2, where x and y are in meters and t is in seconds. Find the magnitude of the net force acting on this object at t = 3 s: 2 3",
  "options": [
   "105 N",
   "108 N",
   "165 N",
   "112 N"
  ],
  "correct": 0,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.7-1",
  "unitId": "u5",
  "lessonId": "ch5-applications",
  "section": "5.7",
  "page": 16,
  "exam": "M2-37-2",
  "stem": "In the figure, if F = 8 N and M = 1kg, and the pulley and all surfaces are frictionless. The tension in the connecting string is:",
  "options": [
   "4.1 N",
   "3.5 N",
   "3.8 N",
   "3.1N"
  ],
  "correct": 0,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": true
 },
 {
  "id": "sabr-5.7-2",
  "unitId": "u5",
  "lessonId": "ch5-applications",
  "section": "5.7",
  "page": 17,
  "exam": "M2-37-2",
  "stem": "Block M is connected by two strings as shown in the figure. If M = 2 kg, the tension in string 1 is:",
  "options": [
   "34 N",
   "3.5 N",
   "11 N",
   "3.1N"
  ],
  "correct": 2,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": true
 },
 {
  "id": "sabr-5.7-3",
  "unitId": "u5",
  "lessonId": "ch5-applications",
  "section": "5.7",
  "page": 18,
  "exam": "M2-35-1",
  "stem": "Two masses connected through the Atwood machine system (as shown in the figure) have an acceleration 1/3 g, where g is the earth gravitational acceleration. The relation exists between the two masses is:",
  "options": [
   "M1=m2",
   "M1= 4m2",
   "M1=0.5m2",
   "M1=2m2"
  ],
  "correct": 2,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": true
 },
 {
  "id": "sabr-5.7-4",
  "unitId": "u5",
  "lessonId": "ch5-applications",
  "section": "5.7",
  "page": 19,
  "exam": "M2-46-2",
  "stem": "A 25 kg box is pushed across a frictionless horizontal floor with a force of 20 N, directed 20° below the horizontal. The acceleration of the box in m/s is: 2",
  "options": [
   "0.95",
   "0.2",
   "0.75",
   "1.7"
  ],
  "correct": 0,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.7-5",
  "unitId": "u5",
  "lessonId": "ch5-applications",
  "section": "5.7",
  "page": 20,
  "exam": "M2-46-2",
  "stem": "A truck is pulling a 3000 kg cargo by a cable as shown in the figure. If the cable is rated for a maximum tension of 1500 N, what is the maximum acceleration before the cable breaks in m/s (ignore the friction forces)? 2",
  "options": [
   "0.5",
   "2",
   "1500",
   "4.5x106"
  ],
  "correct": 3,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": true
 },
 {
  "id": "sabr-5.7-6",
  "unitId": "u5",
  "lessonId": "ch5-applications",
  "section": "5.7",
  "page": 21,
  "exam": "M2-46-2",
  "stem": "A system of two masses is shown in the figure. What is the acceleration of the system (m1 = 3 kg, m2 =6 kg, angle = 30° in m/s (ignore friction forces)? 2",
  "options": [
   "9.8",
   "2.4",
   "5.7",
   "0"
  ],
  "correct": 3,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": true
 },
 {
  "id": "sabr-5.7-7",
  "unitId": "u5",
  "lessonId": "ch5-applications",
  "section": "5.7",
  "page": 22,
  "exam": "M2-36-1",
  "stem": "In the Atwood machine shown in the figure m1=2.0 kg and m2= 4.0 kg. If we ignore friction and the mass of the pulley and string, the tension in the string is:",
  "options": [
   "20.5 N",
   "40.7 N",
   "30.6 N",
   "26.7 N"
  ],
  "correct": 2,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": true
 },
 {
  "id": "sabr-5.7-8",
  "unitId": "u5",
  "lessonId": "ch5-applications",
  "section": "5.7",
  "page": 23,
  "exam": "M2-40-2",
  "stem": "F = 4 Nand m = 2 kg, what is the magnitude of the acceleration in m/s for the block shown where the surface is frictionless 2",
  "options": [
   "5.3",
   "4.4",
   "3.5",
   "6.2"
  ],
  "correct": 3,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": true
 },
 {
  "id": "sabr-5.7-9",
  "unitId": "u5",
  "lessonId": "ch5-applications",
  "section": "5.7",
  "page": 24,
  "exam": "M2-40-2",
  "stem": "A = 40°, B = 60°, and m = 4 kg, determine the tension in string 1.",
  "options": [
   "15 N",
   "22 N",
   "17 N",
   "20 N"
  ],
  "correct": 2,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.7-10",
  "unitId": "u5",
  "lessonId": "ch5-applications",
  "section": "5.7",
  "page": 25,
  "exam": "M2-40-2",
  "stem": "A 3 kg block slides on a frictionless 20° inclined plane. A force of 16 N acting parallel to the incline and up the incline is applied to the block. What is the acceleration of the block in m/s ? 2",
  "options": [
   "2 down the incline",
   "3.9 up the incline",
   "2 up the incline",
   "3.92 down the incline"
  ],
  "correct": 0,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.7-11",
  "unitId": "u5",
  "lessonId": "ch5-applications",
  "section": "5.7",
  "page": 26,
  "exam": "M2-46-1",
  "stem": "1500 kg car is sliding down a frictionless incline with a 30° slope. Simultaneously, a force of 250 N pulls the car upward at an angle of 20° above the inclined surface. The car starts from rest. Calculate the distance the car travels along the incline after 12 seconds.",
  "options": [
   "341.3 m",
   "285.6m",
   "405.5 m",
   "0.58 m"
  ],
  "correct": 1,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.7-12",
  "unitId": "u5",
  "lessonId": "ch5-applications",
  "section": "5.7",
  "page": 27,
  "exam": "M2-45-2",
  "stem": "The Figure shows a box of mass m2 = 1.0 kg on a frictionless plane inclined at angle = 30° It is connected by a cord of negligible mass to a box of mass m1 = 3.0 kg on a horizontal frictionless surface. The pulley is frictionless and massless. If the magnitude of horizontal force is 2.3 N, what is the tension T in the connecting cord?",
  "options": [
   "1.8 N",
   "3.1 N",
   "4.3 N",
   "7.9 N"
  ],
  "correct": 2,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": true
 },
 {
  "id": "sabr-5.7-13",
  "unitId": "u5",
  "lessonId": "ch5-applications",
  "section": "5.7",
  "page": 28,
  "exam": "M2-36-1",
  "stem": "Two bodies, of masses m1 = 6 kg and m2 = 12 kg, are attached through a massless string (stretched over a massless pulley; see figure). All surfaces are frictionless. The tension in the string is:",
  "options": [
   "70 N",
   "100 N",
   "57N",
   "7.9 N"
  ],
  "correct": 0,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": true
 },
 {
  "id": "sabr-5.7-14",
  "unitId": "u5",
  "lessonId": "ch5-applications",
  "section": "5.7",
  "page": 29,
  "exam": "M2-36-2",
  "stem": "Assuming that all surfaces are frictionless, if F = 10 N and M = 2 kg, the tension in the connecting string would be",
  "options": [
   "16 N",
   "30 N",
   "10 N",
   "20 N"
  ],
  "correct": 2,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.7-15",
  "unitId": "u5",
  "lessonId": "ch5-applications",
  "section": "5.7",
  "page": 30,
  "exam": "M2-40-2",
  "stem": "Passenger of mass m 72.2 kg stands stationary on a platform scale in an elevator box as in Fig. What does the scale read in m/s if the elevator accelerates upward at 3.20 m/s and downward at 3.20 m/s ? 2 2 2",
  "options": [
   "9.8, -9.8",
   "939, - 939",
   "939, 477",
   "None are true"
  ],
  "correct": 0,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": true
 },
 {
  "id": "sabr-5.7-16",
  "unitId": "u5",
  "lessonId": "ch5-applications",
  "section": "5.7",
  "page": 31,
  "exam": "M2-41-1",
  "stem": "Two object of mass 2kg and 5kg are connected by a string which passes over a small smooth pulley the tension in the string will be?",
  "options": [
   "28N",
   "11N",
   "14N",
   "None are true"
  ],
  "correct": 1,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.7-17",
  "unitId": "u5",
  "lessonId": "ch5-applications",
  "section": "5.7",
  "page": 32,
  "exam": "M2-45-1",
  "stem": "An elevator has a mass of 1200 kg. It accelerates downward at 4 m/s . The force T 2 exerted by the cable on the elevator is:",
  "options": [
   "16500 N",
   "6960 N",
   "4140 N",
   "1740 N"
  ],
  "correct": 0,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.7-18",
  "unitId": "u5",
  "lessonId": "ch5-applications",
  "section": "5.7",
  "page": 33,
  "exam": "",
  "stem": "In the figure, the pulley and all surfaces are frictionless. If M = 2.2 kg, the tension in the connecting string is:",
  "options": [
   "28N",
   "11N",
   "14N",
   "None are true"
  ],
  "correct": 2,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": true
 },
 {
  "id": "sabr-5.7-19",
  "unitId": "u5",
  "lessonId": "ch5-applications",
  "section": "5.7",
  "page": 34,
  "exam": "F-37-1",
  "stem": "Two blocks are connected by a string and pulley as shown. Assuming that the string and pulley are massless, the magnitude of the acceleration of each block",
  "options": [
   "0.049 m/s2",
   "0.020 m/s2",
   "0.98 m/s2",
   "0.0098 m/s2"
  ],
  "correct": 1,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": true
 },
 {
  "id": "sabr-5.7-20",
  "unitId": "u5",
  "lessonId": "ch5-applications",
  "section": "5.7",
  "page": 35,
  "exam": "F-44-1",
  "stem": "5 kg object placed on a frictionless, horizontal table is connected to a string that passes over a pulley and then is fastened to a hanging 9 kg object, as in the Figure. The acceleration of the two objects in m/s is:",
  "options": [
   "1.30",
   "6.3",
   "5.4",
   "3.6"
  ],
  "correct": 0,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": true
 },
 {
  "id": "sabr-5.7-21",
  "unitId": "u5",
  "lessonId": "ch5-applications",
  "section": "5.7",
  "page": 36,
  "exam": "F-40-1",
  "stem": "An object of mass m = 3 kg moves along a frictionless inclined plane (Angle=30°) under the influence of a force F = 10 N as shown in figure. The acceleration of the mass is:",
  "options": [
   "0.1 m/s2",
   "0.5 m/s2",
   "1 m/s2",
   "1.3 m/s2"
  ],
  "correct": 1,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": true
 },
 {
  "id": "sabr-5.7-22",
  "unitId": "u5",
  "lessonId": "ch5-applications",
  "section": "5.7",
  "page": 37,
  "exam": "F-40-1",
  "stem": "You are standing on a scale in an elevator that is accelerating downward at a constant rate of 1m/s Your mass is 100kg. You look at the scale to determine your weight, it reads: 2",
  "options": [
   "680 N",
   "880 N",
   "980 N",
   "1080 N"
  ],
  "correct": 3,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.7-23",
  "unitId": "u5",
  "lessonId": "ch5-applications",
  "section": "5.7",
  "page": 38,
  "exam": "F-39-2",
  "stem": "A block of weight 49 N is pulled up on a smooth incline of angle 25o with a force of 40 N that makes 30° with the incline. What is the acceleration of the block?",
  "options": [
   "3.72 m/s2",
   "21.74 m/s2",
   "11.19 m/s2",
   "2.79 m/s2"
  ],
  "correct": 3,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.7-24",
  "unitId": "u5",
  "lessonId": "ch5-applications",
  "section": "5.7",
  "page": 39,
  "exam": "F-39-2",
  "stem": "A 10-kg sign is held by two ropes as shown in the figure. The tension on rope A is:",
  "options": [
   "65.4 N",
   "73.7N",
   "77.3 N",
   "87.9 N"
  ],
  "correct": 3,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": true
 },
 {
  "id": "sabr-5.7-25",
  "unitId": "u5",
  "lessonId": "ch5-applications",
  "section": "5.7",
  "page": 40,
  "exam": "F-39-2",
  "stem": "The horizontal surface on which the block slides is frictionless. If F = 20 N and M = 5 kg, the magnitude of the resulting acceleration of the block is:",
  "options": [
   "3.2m/s2",
   "6.2 m/s2",
   "5.3 m/s2",
   "7.5m/s2"
  ],
  "correct": 1,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.7-26",
  "unitId": "u5",
  "lessonId": "ch5-applications",
  "section": "5.7",
  "page": 41,
  "exam": "M2-38-1",
  "stem": "In the figure, if F = 30 N and M = 1.5 kg, the tension in the string connecting M and 2M is: (Assuming that all surfaces are frictionless)",
  "options": [
   "23.1N",
   "19.8 N",
   "16.5 N",
   "27.1N"
  ],
  "correct": 0,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": true
 },
 {
  "id": "sabr-5.7-27",
  "unitId": "u5",
  "lessonId": "ch5-applications",
  "section": "5.7",
  "page": 42,
  "exam": "M2-38-1",
  "stem": "As shown in the figure, a block slides down a frictionless plane having an inclination of 0 = 20\". If the block starts from rest at the top and the length of the incline is 2 m, the acceleration of the block when it reaches the bottom of the incline is:",
  "options": [
   "3.35 m/s2",
   "4.14 m/s2",
   "5.43 m/s2",
   "1.23 m/s2"
  ],
  "correct": 2,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": true
 },
 {
  "id": "sabr-5.8-1",
  "unitId": "u5",
  "lessonId": "ch5-friction",
  "section": "5.8",
  "page": 12,
  "exam": "M2-37-2",
  "stem": "A 4 kg block slides down a 35° incline at a constant speed when a 16 N force is applied acting up and parallel to the incline. The coefficient of kinetic friction between the block and the surface of the incline is:",
  "options": [
   "0.25",
   "0.30",
   "None are true",
   "0.20"
  ],
  "correct": 2,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.8-2",
  "unitId": "u5",
  "lessonId": "ch5-friction",
  "section": "5.8",
  "page": 13,
  "exam": "M2-37-2",
  "stem": "The frictional force of the floor on a large suitcase is least when the suitcase is:",
  "options": [
   "Pushed by a force parallel to the floor.",
   "Pulled by a force directed at an angle above the floor.",
   "None",
   "Dragged by a force parallel to the floor."
  ],
  "correct": 3,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.8-3",
  "unitId": "u5",
  "lessonId": "ch5-friction",
  "section": "5.8",
  "page": 14,
  "exam": "M2-37-2",
  "stem": "A block is pushed across a horizontal surface by the force shown in the figure. If the coefficient of kinetic friction between the block and the surface is 0.3, F = 20 N, 0= 30°, and M= 3 kg, the magnitude of the acceleration of the block in m/s2 is:",
  "options": [
   "2.8",
   "5.4",
   "1.8",
   "2.3"
  ],
  "correct": 2,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": true
 },
 {
  "id": "sabr-5.8-4",
  "unitId": "u5",
  "lessonId": "ch5-friction",
  "section": "5.8",
  "page": 15,
  "exam": "M2-35-1",
  "stem": "A box slides down an inclined plane that makes an angle of 30° with the horizontal. If the coefficient of kinetic friction is 0.22, the acceleration of the box in m/s2 is :",
  "options": [
   "15.5",
   "3.1",
   "0.22",
   "4.7"
  ],
  "correct": 0,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.8-5",
  "unitId": "u5",
  "lessonId": "ch5-friction",
  "section": "5.8",
  "page": 16,
  "exam": "M2-35-1",
  "stem": "2 kg block slides on a rough horizontal surface. A force (P=6 N) is applied to the block as shown in the figure. If the magnitude of the block's acceleration is 1.2 m/s2, the coefficient of kinetic friction between the block and the surface is:",
  "options": [
   "0.12",
   "0.42",
   "0.51",
   "4.7"
  ],
  "correct": 3,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": true
 },
 {
  "id": "sabr-5.8-6",
  "unitId": "u5",
  "lessonId": "ch5-friction",
  "section": "5.8",
  "page": 17,
  "exam": "M2-46-2",
  "stem": "A car is sliding down through incline road 30° above the horizontal with constant speed, the coefficient of kinetic friction of the road is:",
  "options": [
   "5",
   "0.86",
   "0.58",
   "0.35"
  ],
  "correct": 1,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.8-7",
  "unitId": "u5",
  "lessonId": "ch5-friction",
  "section": "5.8",
  "page": 18,
  "exam": "M2-46-2",
  "stem": "Car has a weight of 10 kN traveling up through incline road 30° above the horizontal, the coefficient of friction force of the road is uk = 0.2, how much force the car need to maintain its constant speed:",
  "options": [
   "13.7 kN",
   "7 kN",
   "5 kN",
   "6.7 kN"
  ],
  "correct": 2,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.8-8",
  "unitId": "u5",
  "lessonId": "ch5-friction",
  "section": "5.8",
  "page": 19,
  "exam": "M2-41-1",
  "stem": "A block weighing 80N rests on a plane inclined at 30° to the horizontal. The coefficients of static and kinetic friction are 0.2 and 0.1 respectively. What is the minimum magnitude of the force F parallel to the plane that will prevent the block from slipping?",
  "options": [
   "50 N",
   "26 N",
   "5 N",
   "34 N"
  ],
  "correct": 3,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.8-9",
  "unitId": "u5",
  "lessonId": "ch5-friction",
  "section": "5.8",
  "page": 20,
  "exam": "M2-38-1",
  "stem": "A 2 kg block slides on a rough horizontal surface. A force (P = 7N) is applied tot the block as shown in the figure. If the magnitude of the block's acceleration is 1.2 m/s , the magnitude of the force of friction acting on the block is: 2",
  "options": [
   "6.2 N",
   "1.4 N",
   "2.8 N",
   "3.7N"
  ],
  "correct": 3,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": true
 },
 {
  "id": "sabr-5.8-10",
  "unitId": "u5",
  "lessonId": "ch5-friction",
  "section": "5.8",
  "page": 21,
  "exam": "M2-36-1",
  "stem": "Rank the magnitude of the frictional force of the surface (from largest to smallest) in the following 3 situations: masses of all blocks are the same .",
  "options": [
   "3,2,1",
   "1,3,2",
   "1,2,3",
   "All equal 10 N 10 N 10N"
  ],
  "correct": 3,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.8-11",
  "unitId": "u5",
  "lessonId": "ch5-friction",
  "section": "5.8",
  "page": 22,
  "exam": "M2-40-2",
  "stem": "The block shown is pulled across the horizontal surface at a constant speed by the force shown. If M = 5 kg, F = 14 N and Angle = 35°, what is coefficient of kinetic friction between the block and the horizontal surface.",
  "options": [
   "0.44",
   "0.38",
   "0.28",
   "0.33"
  ],
  "correct": 0,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": true
 },
 {
  "id": "sabr-5.8-12",
  "unitId": "u5",
  "lessonId": "ch5-friction",
  "section": "5.8",
  "page": 23,
  "exam": "M2-46-1",
  "stem": "Two blocks connected by a rope of negligible mass are being dragged by a horizontal force F as shown in the figure. Suppose that F =60 N, m1 =10 kg, m2 =20 kg, and the coefficient of kinetic friction between each block and the surface is 0.100. The tension T on the rope is:",
  "options": [
   "20.0 N",
   "59.0 N",
   "40.4 N",
   "10.2 N"
  ],
  "correct": 1,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": true
 },
 {
  "id": "sabr-5.8-13",
  "unitId": "u5",
  "lessonId": "ch5-friction",
  "section": "5.8",
  "page": 24,
  "exam": "M2-46-1",
  "stem": "A 10 kg hanging weight is connected by a string over a pulley to a 4 kg block that is sliding on a flat table as shown in the figure. If the coefficient of kinetic friction is 0.200, find the tension in the string. Disregard any pulley mass or friction in the pulley.",
  "options": [
   "25.7N",
   "72.3 N",
   "90.2 N",
   "33.6 N"
  ],
  "correct": 3,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": true
 },
 {
  "id": "sabr-5.8-14",
  "unitId": "u5",
  "lessonId": "ch5-friction",
  "section": "5.8",
  "page": 25,
  "exam": "M2-45-2",
  "stem": "When you drag a box along the floor by a force that is parallel to the floor, the magnitude of the force of friction:",
  "options": [
   "Increases when the velocity increases",
   "Decreases when the force parallel to the floor increases",
   "Is independent of velocity or acceleration",
   "Is proportional to the acceleration"
  ],
  "correct": 1,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.8-15",
  "unitId": "u5",
  "lessonId": "ch5-friction",
  "section": "5.8",
  "page": 26,
  "exam": "M2-41-1",
  "stem": "A block of mass 10 kg lies on a horizontal table = The block is at rest. The only forces acting on the block are the force due to gravity and the normal force from the table what is the magnitude of friction force?",
  "options": [
   "98",
   "10",
   "50",
   "0"
  ],
  "correct": 0,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.8-16",
  "unitId": "u5",
  "lessonId": "ch5-friction",
  "section": "5.8",
  "page": 27,
  "exam": "M2-45-1",
  "stem": "A 4 kg block, as in the figure, starts from rest at the top of a rough incline (Angle= 36°). If the frictional force acting on the block is 10 N, the coefficient of kinetic friction between the block and the plane is:",
  "options": [
   "0.315",
   "0.945",
   "0.158",
   "0.631"
  ],
  "correct": 1,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": true
 },
 {
  "id": "sabr-5.8-17",
  "unitId": "u5",
  "lessonId": "ch5-friction",
  "section": "5.8",
  "page": 28,
  "exam": "M2-45-1",
  "stem": "When the three blocks, as in Figure, are released from rest, they accelerate with a magnitude of 0.5 m/s2. Block 1 has mass M, block 2 has 2M, and block 3 has 3M. What is the coefficient of kinetic friction between block 2 and the table?",
  "options": [
   "0.18",
   "0.37",
   "0.25",
   "0.84"
  ],
  "correct": 3,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": true
 },
 {
  "id": "sabr-5.8-18",
  "unitId": "u5",
  "lessonId": "ch5-friction",
  "section": "5.8",
  "page": 29,
  "exam": "",
  "stem": "A 12 kg box rests on a horizontal surface and a boy pulls it with a force makes 30 ° below the horizontal. If the coefficient of static friction is 0.4, the minimum magnitude of the force needed to start the box moving is:",
  "options": [
   "83 N",
   "18 N",
   "71 N",
   "47 N"
  ],
  "correct": 3,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.8-19",
  "unitId": "u5",
  "lessonId": "ch5-friction",
  "section": "5.8",
  "page": 30,
  "exam": "F-46-1",
  "stem": "A 5 kg block is left at rest on the top of a rough incline surface with angle = 30°. If the block slides down with an acceleration of 2 m/s2 , the frictional force acting on the block is:",
  "options": [
   "5.4 N",
   "17.6 N",
   "14.5 N",
   "9.4 N"
  ],
  "correct": 1,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.8-20",
  "unitId": "u5",
  "lessonId": "ch5-friction",
  "section": "5.8",
  "page": 31,
  "exam": "F-45-1",
  "stem": "Shown in Figure, a force of 400 N pushes a 25 kg box. Starting from rest, the box achieves a velocity of 2 m/s in a time of 4 s. The coefficient of kinetic friction between box and floor is:",
  "options": [
   "0.22",
   "0.36",
   "0.52",
   "0.44"
  ],
  "correct": 3,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": true
 },
 {
  "id": "sabr-5.8-21",
  "unitId": "u5",
  "lessonId": "ch5-friction",
  "section": "5.8",
  "page": 32,
  "exam": "F-45-1",
  "stem": "200 N box is to be pulled up a 30 \"incline at constant speed. How large a force parallel to the incline is needed if coefficient of kinetic friction is 0.2 ?",
  "options": [
   "82.2 N",
   "118.5 N",
   "134.6 N",
   "100.8 N"
  ],
  "correct": 0,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-5.8-22",
  "unitId": "u5",
  "lessonId": "ch5-friction",
  "section": "5.8",
  "page": 33,
  "exam": "F-44-1",
  "stem": "A box is pushed up an inclined plane at (angle=30°) with an initial speed of (4.9 m/s) then it was released to move freely. If the kinetic friction coefficient is (0.13). The distance it will cover before it stops is:",
  "options": [
   "2m",
   "5m",
   "4.5 m",
   "3.9 m"
  ],
  "correct": 0,
  "folder": "1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x",
  "figure": false
 },
 {
  "id": "sabr-c6-1",
  "unitId": "u6",
  "lessonId": "ch6-circular-dynamics",
  "section": "CH6",
  "page": 2,
  "exam": "",
  "stem": "The force responsible for holding a car on an unbanked curve (on level) road is:",
  "options": [
   "The vertical component of the normal force",
   "The horizontal component of the normal force",
   "The car weight",
   "The frictional force"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c6-2",
  "unitId": "u6",
  "lessonId": "ch6-circular-dynamics",
  "section": "CH6",
  "page": 2,
  "exam": "",
  "stem": "For a moving car that will not have to rely on the friction to negotiate a banked curved road (of radius 100 m) safely at a speed of 16 m/s, the banking angle should be:",
  "options": [
   "28.7°",
   "20.1°",
   "18.1°",
   "14.6°"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c6-3",
  "unitId": "u6",
  "lessonId": "ch6-circular-dynamics",
  "section": "CH6",
  "page": 2,
  "exam": "",
  "stem": "The amusement park ride shown in the figure consists of a cylindrical room that rotates about its vertical axis. When the rotation is fast enough, a person against the wall can pick his feet up off the floor and remain \"stuck\" to the wall without falling. What is the direction of the normal force exerted on the person in the above events?",
  "options": [
   "Up",
   "Down",
   "Inside",
   "Outside"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c6-4",
  "unitId": "u6",
  "lessonId": "ch6-circular-dynamics",
  "section": "CH6",
  "page": 3,
  "exam": "",
  "stem": "A split curved highway has a number of curved lanes for traffic in one direction. The radius for the inside of the curve is half the radius for the outside. One car, car A, travels on the inside while another car of equal mass, car B, travels at equal speed on the outside of the curve. Which statement about resultant forces on the cars is correct:",
  "options": [
   "The force on A is half the force on B",
   "The force on B is four times the force on A",
   "The force on A is four times the force on B",
   "The force on B is half the force on A"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c6-5",
  "unitId": "u6",
  "lessonId": "ch6-circular-dynamics",
  "section": "CH6",
  "page": 3,
  "exam": "",
  "stem": "A car moving at speed of 15 m/s negotiates a frictionless curved road. Such a ramp is usually banked; this means the roadway is tilted toward the inside of the curve. Suppose the radius of the curve is 50 m. At what angle should the curve be banked?",
  "options": [
   "24.7",
   "11.5",
   "28.6",
   "15,7"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c6-6",
  "unitId": "u6",
  "lessonId": "ch6-circular-dynamics",
  "section": "CH6",
  "page": 3,
  "exam": "",
  "stem": "A truck 2000kg moving on a flat horizontal road negotiates a curve. If the radius of the curve is 40m and the coefficient if static friction is 0.6. what will be the maximum speed of the truck that it can make a successful turn?",
  "options": [
   "156.8 m/s",
   "15.33m/s",
   "30.2m/s",
   "60 m/s"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c6-7",
  "unitId": "u6",
  "lessonId": "ch6-circular-dynamics",
  "section": "CH6",
  "page": 4,
  "exam": "",
  "stem": "A race car travels 40 m/s around a banked (45° with the horizontal) circular (radius = 0.2 km) track. Find the magnitude of the resultant force on the 80 kg driver of this car?",
  "options": [
   "680 N",
   "640 N",
   "720 N",
   "760 N"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c6-8",
  "unitId": "u6",
  "lessonId": "ch6-circular-dynamics",
  "section": "CH6",
  "page": 4,
  "exam": "",
  "stem": "Sports car is rounding a flat curve with radius r =230 m. If the coefficient of static friction between tires and road is 0.9. What is the maximum speed, at which the driver can take the curve without sliding?",
  "options": [
   "45 m/s",
   "2 km/s",
   "100 m/s",
   "10 km/s"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c6-9",
  "unitId": "u6",
  "lessonId": "ch6-circular-dynamics",
  "section": "CH6",
  "page": 4,
  "exam": "",
  "stem": "When a car goes around a circular curve on a level road:",
  "options": [
   "No frictional force is needed because the car simply follows the road.",
   "The frictional force of the road on the car increases when the car's speed increases.",
   "The frictional force of the road on the car increases when the car's speed decreases.",
   "The frictional force of the road on the car increases when the car moves to the outside of the curve."
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c6-10",
  "unitId": "u6",
  "lessonId": "ch6-circular-dynamics",
  "section": "CH6",
  "page": 5,
  "exam": "",
  "stem": "The minimum radius at which an airplane flying at 400 m/s can make a U-turn if its centripetal acceleration is not to exceed 4g is:",
  "options": [
   "2.3 km",
   "6.4 km",
   "4.1 km",
   "1.5 km"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c6-11",
  "unitId": "u6",
  "lessonId": "ch6-circular-dynamics",
  "section": "CH6",
  "page": 5,
  "exam": "",
  "stem": "A 2 kg mass attached to the end of a string 2 m long is whirled in a vertical circle. The tension in the string is 52 N when the stone at the bottom of the circle. Then, the stone's speed is:",
  "options": [
   "5.7 m/s",
   "5.3 m/s",
   "4.9 m/s",
   "4 m/s"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c6-12",
  "unitId": "u6",
  "lessonId": "ch6-circular-dynamics",
  "section": "CH6",
  "page": 5,
  "exam": "",
  "stem": "A car enters a roundabout with a radius r= 50m. If the coefficient of static friction of the road is 0.2, the maximum velocity the car can attain before skidding is:",
  "options": [
   "7 m/s",
   "10 m/s",
   "12 m/s",
   "15 m/s"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c6-13",
  "unitId": "u6",
  "lessonId": "ch6-circular-dynamics",
  "section": "CH6",
  "page": 6,
  "exam": "",
  "stem": "A particle moves in a circular path of radius r=2m with constant velocity. The particle completes one full cycle in 6 s. The radial acceleration of this particle in m/s is: 2",
  "options": [
   "1.2",
   "1.8",
   "2.2",
   "3.2"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c6-14",
  "unitId": "u6",
  "lessonId": "ch6-circular-dynamics",
  "section": "CH6",
  "page": 6,
  "exam": "",
  "stem": "When a car moves with constant velocity on a rough circular path with radius R, the static friction force :",
  "options": [
   "Increases as the velocity decreases",
   "Increases as the velocity increases.",
   "Will remain the same as the velocity changes.",
   "Has no effect on the car motion"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c6-15",
  "unitId": "u6",
  "lessonId": "ch6-circular-dynamics",
  "section": "CH6",
  "page": 6,
  "exam": "",
  "stem": "A small object is suspended from a string of length 2 m. The object revolves with constant speed on a horizontal circle (conical pendulum) as the string makes an angle =30° with the vertical (as shown in the figure). The object speed is:",
  "options": [
   "1.7 m/s",
   "2.2 m/s",
   "2.9 m/s",
   "2.4 m/s"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c6-16",
  "unitId": "u6",
  "lessonId": "ch6-circular-dynamics",
  "section": "CH6",
  "page": 7,
  "exam": "",
  "stem": "You are riding a Ferris wheel (as shown in the figure) that is rotating with constant speed in vertical plane. The direction of your centriptal acceleration when you are at the top of the wheel is",
  "options": [
   "Upward",
   "Downward",
   "To the left",
   "Impossible to determine"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c6-17",
  "unitId": "u6",
  "lessonId": "ch6-circular-dynamics",
  "section": "CH6",
  "page": 7,
  "exam": "",
  "stem": "A race car travels with constant speed of 20 m/s around a banked (45° with the horizontal) circuler (radius =0.2 km) track. The magnitude of the resultant force on the 80 kg driver of this car is:",
  "options": [
   "0.16 kN",
   "0.64 kN",
   "0.82 kN",
   "1.1 kN"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c6-18",
  "unitId": "u6",
  "lessonId": "ch6-circular-dynamics",
  "section": "CH6",
  "page": 7,
  "exam": "",
  "stem": "On a frictionless banked curved road, which has a radius of 50.0 meters and a banking angle of 15°? The maximum possible speed without slipping for a car moving on it is:",
  "options": [
   "13.0 m/s",
   "11.6 m/s",
   "8.0 m/s",
   "15.0 m/s"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c6-19",
  "unitId": "u6",
  "lessonId": "ch6-circular-dynamics",
  "section": "CH6",
  "page": 8,
  "exam": "",
  "stem": "The maximum speed of a car moving in a curve is independent of",
  "options": [
   "The radius of the curve.",
   "The coefficient of friction between the car and the road",
   "The mass of the car",
   "The banking angle of the curve"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c6-20",
  "unitId": "u6",
  "lessonId": "ch6-circular-dynamics",
  "section": "CH6",
  "page": 8,
  "exam": "",
  "stem": "A car moving on a flat, horizontal circular road of radius 35 m. If the coefficient of static friction between the tires and pavement is 0.5, the maximum speed can the car has is:",
  "options": [
   "21.7 m/s",
   "13.2 m/s",
   "11.8 m/s",
   "14.5 m/s"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c6-21",
  "unitId": "u6",
  "lessonId": "ch6-circular-dynamics",
  "section": "CH6",
  "page": 8,
  "exam": "",
  "stem": "A bicyclist is making a turn along an arc of a circle with radius 20 m, at a speed of 5 m/s. If the combined mass of the cyclist plus the bike is 60 kg, how great a static friction force must the road be able to exert on the tires?",
  "options": [
   "50 N",
   "75 N",
   "85 N",
   "95 N"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c6-22",
  "unitId": "u6",
  "lessonId": "ch6-circular-dynamics",
  "section": "CH6",
  "page": 9,
  "exam": "",
  "stem": "An engineer is designing a curved off-ramp for a freeway. Since the off-ramp is curved, he wants to bank it to make it less likely that motorists going too fast will wipe out. If the radius of the curve is r = 80 m, how great should the banking angle, 0, be so that for a car going at a speed v = 20 m/s, no static friction force whatsoever is required to allow the car to make the curve?",
  "options": [
   "18°",
   "20°",
   "24°",
   "27°"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c6-23",
  "unitId": "u6",
  "lessonId": "ch6-circular-dynamics",
  "section": "CH6",
  "page": 9,
  "exam": "",
  "stem": "A 1000 kg car follows a curved path and the centripetal force is 10000 N. If the car is moving at a constant speed of 30 m/s, what is the radius of the curve?",
  "options": [
   "90 m",
   "150 m",
   "300 m",
   "500 m"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c6-24",
  "unitId": "u6",
  "lessonId": "ch6-circular-dynamics",
  "section": "CH6",
  "page": 9,
  "exam": "",
  "stem": "The same centripetal force is being applied to two masses, M1 and M2, which are traveling at the same speed along two curved paths with radiuses R1 and R2, respectively. If R1 = 2 R2 then the relation between masses is:",
  "options": [
   "M1=4M2",
   "M1= 2M2",
   "MI= 1/2 M2",
   "MI= 1/4 M2"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c6-25",
  "unitId": "u6",
  "lessonId": "ch6-circular-dynamics",
  "section": "CH6",
  "page": 10,
  "exam": "",
  "stem": "The maximum force that a 0.5 meter wire can sustain before breaking is 135 N. If a boy attached a stone to the end of this string and by his other hand he whirls the attached stone horizontally in a circle with speed of 15 m/s. What is the maximum mass of this stone?",
  "options": [
   "0.1 kg",
   "4 kg",
   "1.5 kg",
   "0.3 kg"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c6-26",
  "unitId": "u6",
  "lessonId": "ch6-circular-dynamics",
  "section": "CH6",
  "page": 10,
  "exam": "",
  "stem": "A coin is placed in a rotating table with static friction coefficient of 0.15. Vertical When the coin reaches the speed of 0.86 m/s it slides out . At what distance (r) was the coin from the axis of the rotating table before it slides?",
  "options": [
   "1 m",
   "1.5 m",
   "0.5 m",
   "0.75 m"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c6-28",
  "unitId": "u6",
  "lessonId": "ch6-circular-dynamics",
  "section": "CH6",
  "page": 11,
  "exam": "",
  "stem": "If a flying pilot feels weightless as he passes over the top of a vertical circular path of radius 4940 m, his speed at that position is:",
  "options": [
   "155 m/s",
   "222 m/s",
   "494 m/s",
   "343 m/s"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c6-30",
  "unitId": "u6",
  "lessonId": "ch6-circular-dynamics",
  "section": "CH6",
  "page": 11,
  "exam": "",
  "stem": "You are riding on a Ferris wheel that is rotating with a constant speed. The car in which you are riding always maintains its correct upward orientation (it doesn't invert). What is the direction of the normal force exerted by the seat on you when you are at the top of the wheel?",
  "options": [
   "Upward",
   "Downward",
   "To the right",
   "To the left"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c6-31",
  "unitId": "u6",
  "lessonId": "ch6-circular-dynamics",
  "section": "CH6",
  "page": 12,
  "exam": "",
  "stem": "A car travels around an unbanked highway curve (radius 0.15 km) at a constant speed of 25 m/s. The magnitude of the resultant force acting on the driver, who weighs 0.8 kN is:",
  "options": [
   "0.000 kN",
   "0.340 kN",
   "0.255 kN",
   "0.292 kN"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c6-32",
  "unitId": "u6",
  "lessonId": "ch6-circular-dynamics",
  "section": "CH6",
  "page": 12,
  "exam": "",
  "stem": "A car of mass 1200 kg is taking a flat turn with a radius of 40 m. If the coefficient of static friction between the tires and the road is 0.3, what is the maximum speed the car can travel without skidding?",
  "options": [
   "8 m/s",
   "10.8 m/s",
   "12 m/s",
   "13.2 m/s"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c6-33",
  "unitId": "u6",
  "lessonId": "ch6-circular-dynamics",
  "section": "CH6",
  "page": 12,
  "exam": "",
  "stem": "A van is moving at a speed of 13.1 m/s on a horizontal flat path negotiates a curve. If the radius of the curve is 35 m, then the coefficient of static friction between the tires and the path that the car can make turn successfully is:",
  "options": [
   "0.25",
   "0.50",
   "0.03",
   "0.3"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c6-34",
  "unitId": "u6",
  "lessonId": "ch6-circular-dynamics",
  "section": "CH6",
  "page": 13,
  "exam": "",
  "stem": "On a rainy day the car begins to skid on the curve when its speed reaches 20 m/s. What is the coefficient of static friction if the radius of the curve is 45 m:",
  "options": [
   "0.05",
   "0.91",
   "0.18",
   "0.29"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c6-36",
  "unitId": "u6",
  "lessonId": "ch6-circular-dynamics",
  "section": "CH6",
  "page": 13,
  "exam": "",
  "stem": "A car goes around horizontal curve road with constant speed 14 m/s, the total force on the driver has magnitude 100 N. If the speed of the car is 28 m/s, then the total force on the driver will be:",
  "options": [
   "200 N",
   "400 N",
   "40 N",
   "10 N"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c6-37",
  "unitId": "u6",
  "lessonId": "ch6-circular-dynamics",
  "section": "CH6",
  "page": 14,
  "exam": "",
  "stem": "The pilot of an airplane executes a constant-speed loop-the-loop maneuver in a vertical circle (as in the figure). The speed of the airplane is 225 m/s, and the radius of the circle is 2.7 km. If the pilot s true weight is 700 N, his apparent weight at the lowest point is:",
  "options": [
   "5 kN",
   "4 kN",
   "3 kN",
   "2 kN"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c6-38",
  "unitId": "u6",
  "lessonId": "ch6-circular-dynamics",
  "section": "CH6",
  "page": 14,
  "exam": "",
  "stem": "A 30 kg child rides on a circus Ferris wheel that takes her around a vertical circular path with a radius of 20 m every 22 s. What is the magnitude of the resultant force on the child at the highest point on this trajectory?",
  "options": [
   "49 N",
   "25 N",
   "39N",
   "26 N"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c6-39",
  "unitId": "u6",
  "lessonId": "ch6-circular-dynamics",
  "section": "CH6",
  "page": 14,
  "exam": "",
  "stem": "A conical pendulum is made from a mass of 0.2 kg which moves in a circle of radius 0.4 m at a constant speed. The string makes an angle of 30° with the vertical. The speed of the mass is:",
  "options": [
   "1.1 m/s",
   "2.2 m/s",
   "1.5 m/s",
   "2.8 m/s"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c6-40",
  "unitId": "u6",
  "lessonId": "ch6-circular-dynamics",
  "section": "CH6",
  "page": 15,
  "exam": "",
  "stem": "The pilot of an airplane executes a constant-speed loop-the-loop maneuver in a vertical circle. The speed of the airplane is 440 ft/s, and the radius of the circle is 1200 ft. If the pilot's true weight is 160 lb, the pilot's apparent weight at the lowest point is: (take g = 32 ft/s ) 2",
  "options": [
   "544 lb",
   "437 lb",
   "762 lb",
   "967 lb"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c6-42",
  "unitId": "u6",
  "lessonId": "ch6-circular-dynamics",
  "section": "CH6",
  "page": 15,
  "exam": "",
  "stem": "A 1500 kg car is moving on a flat, horizontal road negotiates a curve of radius 40 m, If the car speed is 13.1 m/s, the coefficient of static friction between the tires and the pavement is:",
  "options": [
   "0.53",
   "0.44",
   "0.35",
   "0.62"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c6-43",
  "unitId": "u6",
  "lessonId": "ch6-circular-dynamics",
  "section": "CH6",
  "page": 16,
  "exam": "",
  "stem": "A split curved highway has a number of curved lanes for traffic in one direction The radius for the inside of the curve is half the radius for the outside. One car, car A, travels on the inside while another car of equal mass, car B, travels at equal speed on the outside of the curve. Which statement about resultant forces on the cars is true?",
  "options": [
   "The force on A is half the force on B.",
   "The force on A is four times the force on B.",
   "The force on B is half the force on A.",
   "The force on B is four times the force on A."
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-1",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 18,
  "exam": "",
  "stem": "A 6 kg block initially at rest is pulled to the right along a horizontal frictionless surface by a constant horizontal force of 10 N. The speed of the block after it moved 3 meter is:",
  "options": [
   "5.13 m/s",
   "7.22 m/s",
   "4.73 m/s",
   "3.16 m/s"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-2",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 18,
  "exam": "",
  "stem": "A bullet of mass 5 g was fired horizontally with a speed of 600 m/s to penetrate a wall for a depth of 4 cm. The average frictional force that stopped the pullet is:",
  "options": [
   "11.5 kN",
   "33.2 kN",
   "22.5 kN",
   "42.2 kN"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-3",
  "unitId": "u7",
  "lessonId": "ch7-work-scalar",
  "section": "CH7",
  "page": 18,
  "exam": "",
  "stem": "The scalar (dot) product of two vectors is negative, it means that",
  "options": [
   "The angle between the vectors is less than 90 degrees.",
   "The angle between the vectors is 90 degrees.",
   "The angle between the vectors is greater than 270 degrees.",
   "The angle between the vectors is between 90 and 180 degrees."
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-4",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 19,
  "exam": "",
  "stem": "Two students lift the same heavy box to the same height using the same vertical path but with different time periods. Assuming the box initial and final speed are zero in each case, the student with the longer time period did less:",
  "options": [
   "Work",
   "Force",
   "Power",
   "Displacement"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-5",
  "unitId": "u7",
  "lessonId": "ch7-varying-force",
  "section": "CH7",
  "page": 19,
  "exam": "",
  "stem": "A spring is stretched to 15 cm; the spring's force and displacement are plotted as shown in the next graph. What is the work done by the spring?",
  "options": [
   "45 J",
   "-22.5 J",
   "22.5 J",
   "-45 J"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c7-6",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 19,
  "exam": "",
  "stem": "A car speed is 30 m/s. If it brakes and slides a distance d to stop, what is d? (the kinetic coefficient of friction between tiers and pavement is 0.5)",
  "options": [
   "129 m",
   "38 m",
   "65 m",
   "92 m"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-7",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 20,
  "exam": "",
  "stem": "A pearson is pulling a box with force F = 120 N, as shown in the figure. If the pearson's power is 200 W at a specific instant, what is the speed v of the box at this instant?",
  "options": [
   "3.3 m/s",
   "4.5 m/s",
   "5.1 m/s",
   "2.7 m/s"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c7-8",
  "unitId": "u7",
  "lessonId": "ch7-varying-force",
  "section": "CH7",
  "page": 20,
  "exam": "",
  "stem": "A dart is loaded into a spring-loaded toy dart gun by pushing the spring in by a distance d. For the next loading, the spring is compressed a distance 2d. How much work is required to load the second dart compared to that required to load the first?",
  "options": [
   "Four times as much",
   "Two times as much",
   "The same",
   "Half as much"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-9",
  "unitId": "u7",
  "lessonId": "ch7-work-scalar",
  "section": "CH7",
  "page": 20,
  "exam": "",
  "stem": "A force F=(6i+2j) N acts on a particle that undergoes a displacement r=(3i+j) m. The angle between F and r is:",
  "options": [
   "125.8°",
   "143.1°",
   "165°",
   "0°"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-10",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 21,
  "exam": "",
  "stem": "A 5 kg block is pulled over a rough horizontal surface by a constant force of 18 N acting at an angle of 21° above the horizontal. If the speed of the block increases from 4 m/s to 8 m/s in a displacement of 11 m, the work done by the friction force during this displacement is:",
  "options": [
   "25 J",
   "- 48 J",
   "-65 J",
   "36 J"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-11",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 21,
  "exam": "",
  "stem": "A man weighs 650 N climbs a 15 m vertical rope at a constant speed in 13 seconds. What is his power output?",
  "options": [
   "696 W",
   "750 W",
   "621 W",
   "554 W"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-12",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 21,
  "exam": "",
  "stem": "A man with a mass of 100 kg runs up the stairs of 25 m inclined an angle 30° to the horizontal in one minute at constant speed. His average power is:",
  "options": [
   "110 W",
   "204 W",
   "300 W",
   "175 W"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-13",
  "unitId": "u7",
  "lessonId": "ch7-work-scalar",
  "section": "CH7",
  "page": 22,
  "exam": "",
  "stem": "A football player kicks the ball in the ground from position A = (3i + 4]) m to position B=(4i+6j) m by a force of F =(10i+20j)N. What is the work done by him",
  "options": [
   "11J",
   "120 J",
   "-28J",
   "50 J"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-14",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 22,
  "exam": "",
  "stem": "A student of mass 100 kg runs up the stairs of 25 m, inclined an angle of 30° to the horizontal in 1 minutes at constant speed. His average power is at least:",
  "options": [
   "208 W",
   "108 W",
   "300 W",
   "75 W"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-15",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 22,
  "exam": "",
  "stem": "A Motor lifts a 500 kg load vertically at a constant speed of 3 m/s. What is the power output of the motor?",
  "options": [
   "12.5 kW",
   "14.7 kW",
   "15 kW",
   "16 kW"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-16",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 23,
  "exam": "",
  "stem": "The electric motor of a model train accelerate the train from rest to 0.620m/s in 21.0 ms. The total mass of the train is 875 g. find the average power delivered to the train during the acceleration,",
  "options": [
   "16 W",
   "8.0 W",
   "1000 W",
   "800 W"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-18",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 23,
  "exam": "",
  "stem": "A proton of mass m = 1.67 x 10 kg is being accelerated along a straight line at 3.6 X 10 m/s in a machine. If the proton has initial speed of 2.4 X 10 m/s and travels 3.5cm, what then is its speed and change in its kinetic energy? -27 15 2 7",
  "options": [
   "4.2 X 10 m/s, 8.2 X 10 J 7 -13",
   "2.9 X10 m/s , 2.1 X 10 J 7 13",
   "9.4 X 10 m/s, 8.2 X 10 J 6 -12",
   "None of these"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c7-19",
  "unitId": "u7",
  "lessonId": "ch7-work-scalar",
  "section": "CH7",
  "page": 24,
  "exam": "",
  "stem": "A particle moving to the left is slowed down by a force F pushing it to the right. The work done by the force F on the particle is:",
  "options": [
   "Positive",
   "Negative",
   "Zero",
   "Both positive and negative"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-20",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 24,
  "exam": "",
  "stem": "As a 6.0 kg object moves from (2i+ 5j) m to (6i-2j) m, the constant resultant force acting on it is equal to (i-2j ) N. If the speed of the object at the initial position is 4.0 m/s, what is its kinetic energy at its final position?",
  "options": [
   "47 J",
   "66 J",
   "53 J",
   "70 J"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-21",
  "unitId": "u7",
  "lessonId": "ch7-work-scalar",
  "section": "CH7",
  "page": 24,
  "exam": "",
  "stem": "A block slides on a rough horizontal surface from point A to point B. A force (magnitude P=4.0 N) acts on the block between A and B, as shown. Points A and B are 2.0 m apart. If the kinetic energies of the block at A and B are 5.0 J and 4.0 J, respectively, how much work is done on the block by the force of friction as the block moves from A to B?",
  "options": [
   "7.1 J",
   "-7.1 J",
   "8.1 J",
   "-8.1 J"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c7-22",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 25,
  "exam": "",
  "stem": "A kilo-watt-hour is a unit of",
  "options": [
   "Power",
   "Force",
   "Acceleration",
   "Energy"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-23",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 25,
  "exam": "",
  "stem": "A person is lifting a 4.0-kg object from the bottom of a well at a constant speed of 2.0 m/s for 5.0 s. Work done by the person is",
  "options": [
   "0.39 kJ",
   "0.20 kJ",
   "0.49 kJ",
   "0.27 kJ"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-24",
  "unitId": "u7",
  "lessonId": "ch7-work-scalar",
  "section": "CH7",
  "page": 25,
  "exam": "",
  "stem": "When a particle of mass ' m ' goes around a full horizontal circle of radius r; work done by all forces is",
  "options": [
   "Negative",
   "Positive",
   "Zero",
   "Mv /r 2"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-25",
  "unitId": "u7",
  "lessonId": "ch7-varying-force",
  "section": "CH7",
  "page": 26,
  "exam": "",
  "stem": "A spring is pushed two times, in the first time it was compressed a distance d and in the second time it was compressed a distance 2d. The work required to compress the spring the second time compared to that required to compress it the first time is:",
  "options": [
   "4 times",
   "9 times",
   "The same",
   "16 times"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-26",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 26,
  "exam": "",
  "stem": "An object with a mass 2 kg is moving on a frictionless surface with an initial velocity Vi=6i-2j m/s. After a time t its velocity becomes Vf= 10i+ 5j m/s. The kinetic energy of this object after the time t:",
  "options": [
   "Remains the same",
   "Doubles",
   "Increases by 85 J",
   "Cannot be found"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-27",
  "unitId": "u7",
  "lessonId": "ch7-varying-force",
  "section": "CH7",
  "page": 26,
  "exam": "",
  "stem": "To stretch a spring on a frictionless surface for 25 cm you need a work of 2 J. The force required to do this stretching is:",
  "options": [
   "8N",
   "16N",
   "24",
   "30 N"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-29",
  "unitId": "u7",
  "lessonId": "ch7-work-scalar",
  "section": "CH7",
  "page": 27,
  "exam": "",
  "stem": "Object moving along the x axis is acted upon a force Fx that varies with position as shown. How much work is done by this force as the object moves from x = 2 m to x = 8 m?",
  "options": [
   "-10 J",
   "10 J",
   "30 J",
   "-30 J"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c7-31",
  "unitId": "u7",
  "lessonId": "ch7-work-scalar",
  "section": "CH7",
  "page": 28,
  "exam": "",
  "stem": "A 2.5 kg object falls vertically downward. The work done by the force of gravity exerts on the object as it falls 80 cm is:",
  "options": [
   "30J",
   "25 J",
   "15J",
   "20 J"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-32",
  "unitId": "u7",
  "lessonId": "ch7-varying-force",
  "section": "CH7",
  "page": 28,
  "exam": "",
  "stem": "When a 4 kg object is hung vertically on a certain light spring that obeys Hooke's law, the .. spring stretches 2.5 cm. If the 4 kg object is removed and a 1.5 kg block is hung on the spring, then the spring will stretch",
  "options": [
   "2.32 cm",
   "1.25 cm",
   "0.94 cm",
   "0.63 cm"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-33",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 28,
  "exam": "",
  "stem": "A 6 kg block initially at rest is pulled to the right by a constant force of 12 N along a horizontal rough surface of U = 0.15. The speed of the block after it has moved 3 m is: K",
  "options": [
   "3.1 m/s",
   "0.87 m/s",
   "1.4 m/s",
   "1.7 m/s"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-34",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 29,
  "exam": "",
  "stem": "If a 600 N Marine in basic training climbs a 10 m vertical rope at a constant speed in 8 s, his power output is:",
  "options": [
   "500 W",
   "750 W",
   "600 W",
   "1000 W"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-35",
  "unitId": "u7",
  "lessonId": "ch7-work-scalar",
  "section": "CH7",
  "page": 29,
  "exam": "",
  "stem": "A coin slides over a frictionless plane and across an xy coordinate system from the origin point with xy coordinates (3.0m,4.0m) while a constant force of magnitude 2.ON acts on it and is directed at a counterclockwise angle of 100° from the positive direction of the x axis. How much work is done by the force on the coin during the displacement>",
  "options": [
   "11.5J",
   "10.2J",
   "6.8J",
   "2.2J"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-36",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 29,
  "exam": "",
  "stem": "A block of mass 20 kg is pulled up a rough incline. The pulling force is 200 N parallel to the incline, which makes an angle of 30° with the horizontal. The coefficient of kinetic friction is 0.100, and the block is pulled 10 m. The change in kinetic energy of the crate (in unit of J) is:",
  "options": [
   "250",
   "450",
   "610",
   "850"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-37",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 30,
  "exam": "",
  "stem": "A 5 kg block is attached to a spring of force constant 600 N/m. The block is pulled 5 cm to the right of equilibrium and released from rest. Find the coefficient of friction between the block and the surface if the speed of the block as it passes through equilibrium is 0.5 m/s.",
  "options": [
   "0.051",
   "0.125",
   "0.245",
   "0.331"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-38",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 30,
  "exam": "",
  "stem": "An older model car accelerates from rest to a speed v in 15 seconds. A newer, more powerful sports car accelerates from rest to 3v in the same time period. If the mass of both cars is the same, find the ratio of the power of the newer car to that of the older car?",
  "options": [
   "6",
   "9",
   "4",
   "1 39- 80 kg boy slides down an icy hill at initial velocity 1.0 m/s. After 2 s, he reached the bottom at velocity 2.0 m/s. How much power does that require?"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-41",
  "unitId": "u7",
  "lessonId": "ch7-work-scalar",
  "section": "CH7",
  "page": 31,
  "exam": "",
  "stem": "Box with a mass m is pushed for a distance L on a rough horizontal surface, with coefficient of kinetic friction then pulled back again to its original position. The total work done by the force of friction is:",
  "options": [
   "U mgL k",
   "-u mgL k",
   "2 u mgL k",
   "-2 u mgL k"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-42",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 31,
  "exam": "",
  "stem": "A 5 kg block is pulled over a rough horizontal surface by a constant force of 20 N at an angle 20° above the horizontal. If the speed of the block increases from 4 m/s to 8 m/s in a displacement of 12 m, the magnitude of the work done in joules by the friction force during this displacement is:",
  "options": [
   "82.1 J",
   "105.5 J",
   "120.8 J",
   "225.5 J"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-43",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 32,
  "exam": "",
  "stem": "A man on a bicycle has a total mass of 90 kg. The power required for the cyclist to maintain a constant speed of 30 km/h up an incline of 10° above the horizontal is:",
  "options": [
   "153 W",
   "357 W",
   "1276 W",
   "4590 W"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-44",
  "unitId": "u7",
  "lessonId": "ch7-work-scalar",
  "section": "CH7",
  "page": 32,
  "exam": "",
  "stem": "A car is traveling at 22.4 m/s on a horizontal highway. If the coefficient of static friction between road and tires on a rainy day is 0.1, the minimum distance in which the car will stop is:",
  "options": [
   "511 m",
   "90 m",
   "323 m",
   "251 m"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-45",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 32,
  "exam": "",
  "stem": "An elevator has a mass of 1000 kg and carries a load of 800 kg. If a constant frictional force of 2000 N retards its motion upward, the required power delivered by the motor to lift the elevator at a constant speed of 3.00 m/s is:",
  "options": [
   "60 kW",
   "44 kW",
   "100 kW",
   "150 kW"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-46",
  "unitId": "u7",
  "lessonId": "ch7-work-scalar",
  "section": "CH7",
  "page": 33,
  "exam": "",
  "stem": "Force acting on an object moving along the x axis is given by Fx = (14x -3x2) N, where x is in m. The work done by this force as the object moves from x =- 1 m to x =+2 m is:",
  "options": [
   "-28J",
   "28 J",
   "40 J",
   "12 J"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-48",
  "unitId": "u7",
  "lessonId": "ch7-work-scalar",
  "section": "CH7",
  "page": 33,
  "exam": "",
  "stem": "A force F =(6i-2j) N acts on a particle that undergoes a displacement r = (3i+j) m. The work done by the force on the particle is:",
  "options": [
   "4 J",
   "8 J",
   "12 J",
   "16 J"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-49",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 34,
  "exam": "",
  "stem": "A 10 kg block at rest is pulled across a rough horizontal surface with a constant force of 50 N. The coefficient of kinetic friction between the block and the surface is 0.30. The speed of the block after it has been pulled a distance of 5 m (in m/s):",
  "options": [
   "2.42",
   "4.54",
   "7.07",
   "29.4"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-50",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 34,
  "exam": "",
  "stem": "A 5 kg concrete block is connected by a rope to a motor. The block is being pulled upward with acceleration of 1.20 m/s . A constant friction force of 2 N opposes its upward motion. If the speed of the block is 2 m/s, the power of the motor is (in watt): 2",
  "options": [
   "102",
   "106",
   "110",
   "114"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-51",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 34,
  "exam": "",
  "stem": "A 1200 kg car moving on a horizontal surface has speed v = 36 km/h, when it strikes a horizontal spring and is brought to rest in a distance of 2 m. What is the spring constant k ?",
  "options": [
   "32 kN/m",
   "31 kN/m",
   "35 kN/m",
   "30 kN/m"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-52",
  "unitId": "u7",
  "lessonId": "ch7-varying-force",
  "section": "CH7",
  "page": 35,
  "exam": "",
  "stem": "A certain light spring that attached with on object of 4.00kg is hung vertically, then the spring stretches 2.50 cm. if the 4.00kg object is removed, how far will the spring stretch if another block of 1.50kg is hung on it?",
  "options": [
   "0.06cm",
   "0.34cm",
   "0.63cm",
   "0.94cm"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-53",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 35,
  "exam": "",
  "stem": "A 5 kg object is pulled along a horizontal surface at a constant speed by a 15 N force acting 20° above the horizontal. How much work is done by this force as the object moves 6 m?",
  "options": [
   "85 J",
   "105 J",
   "71 J",
   "42 J"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-54",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 35,
  "exam": "",
  "stem": "Ball A has half the mass and 8 times the kinetic energy of ball B. The speed ratio of ball B to ball A is:",
  "options": [
   "1",
   "0.5",
   "0.75",
   "0.25"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-55",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 36,
  "exam": "",
  "stem": "A dart is loaded into a spring-loaded toy dart gun by pushing the spring in by a distance d. For the next loading, the spring is compressed a distance d/2. the dart would gain kinetic energy compared to the first one (k2/k1)?",
  "options": [
   "Half as much",
   "One-fourth as much",
   "Two times as much",
   "The same"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-56",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 36,
  "exam": "",
  "stem": "A box with m = 2 kg moves to the left on a horizontal frictionless surface with velocity y = 6 m/s collides with a spring that has spring constant of k = 2000 N/m. Using work- kinetic energy theorem, If the spring is compressed for a distance 15 cm then the velocity of the box becomes:",
  "options": [
   "2.5 m/s",
   "5.1 m/s",
   "3.7 m/s",
   "6.3 m/s"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-57",
  "unitId": "u7",
  "lessonId": "ch7-work-scalar",
  "section": "CH7",
  "page": 36,
  "exam": "",
  "stem": "During a storm a crate is sliding across a frictionless parking through a displacement d = -(3.0)mi while a steady wind pushes against the crate with force F (2.0N)i +(-6.0N) j How much work does this force do on the crate during the displacement?",
  "options": [
   "(-6.0i+18.0j) J",
   "- 6.0J",
   "(12.0j) J",
   "(-24.0i) J"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-58",
  "unitId": "u7",
  "lessonId": "ch7-work-scalar",
  "section": "CH7",
  "page": 37,
  "exam": "",
  "stem": "When a box of mass m is pulled a distance d along a rough horizontal surface with coefficient of kinetic friction , then pulled back along the same path to its original position, the work done by friction is:",
  "options": [
   "Zero",
   "- u mgd k",
   "+ u mgd k",
   "-2u mgd k"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-59",
  "unitId": "u7",
  "lessonId": "ch7-varying-force",
  "section": "CH7",
  "page": 37,
  "exam": "",
  "stem": "A certain uniform spring has spring constant k. Now the spring is cut in half with a spring constant k' for each half. The relationship between k and k' is:",
  "options": [
   "K= k'",
   "K = 2k'",
   "K'=2k",
   "K'=4k"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-60",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 37,
  "exam": "",
  "stem": "A skier of mass 70 kg is pulled up a slope by a motor driven cable. If a motor is used to pull him a distance of 60 m up a 30° slope (assumed frictionless) at a constant speed of 2 m/s, the required power delivered by the motor is:",
  "options": [
   "320 W",
   "575 W",
   "511 W",
   "686 W"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-61",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 38,
  "exam": "",
  "stem": "A 40 kg box initially at rest is pushed 5 m along a rough, horizontal floor with a constant applied horizontal force of 130 N. If the coefficient of friction between the box and the floor is 0.3, find the change in the kinetic energy of the box is:",
  "options": [
   "34 J",
   "27 J",
   "45 J",
   "62 J"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-62",
  "unitId": "u7",
  "lessonId": "ch7-work-scalar",
  "section": "CH7",
  "page": 38,
  "exam": "",
  "stem": "A force F =2x+5 acts on a particle, during the displacement of the particle from x =0 m to x = 2 m, the work done by the force is:",
  "options": [
   "14 J",
   "4 J",
   "6 J",
   "16 J"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-63",
  "unitId": "u7",
  "lessonId": "ch7-work-scalar",
  "section": "CH7",
  "page": 38,
  "exam": "",
  "stem": "A constant force of 15 N in the negative y direction acts on a particle as it moves from the origin to the point (3i + 3j – 1k) m. The work done by the given force during this displacement is:",
  "options": [
   "+ 45 J",
   "– 30 J",
   "+ 30 J",
   "– 45 J"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-64",
  "unitId": "u7",
  "lessonId": "ch7-varying-force",
  "section": "CH7",
  "page": 39,
  "exam": "",
  "stem": "The force an ideal spring exerts on an object is given by Fx = –kx, where x measures the displacement of the object from its equilibrium (x = 0) position. If k = 60 N/m, the work done by this force as the object moves from x = – 0.2 m to x = 0 is:",
  "options": [
   "+ 1.2 J",
   "– 1.2 J",
   "+ 2.7 J",
   "– 2.7 J"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-65",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 39,
  "exam": "",
  "stem": "Equal amounts of work are performed on two bodies, A and B, initially at rest, and of masses M and 2M respectively. The relation between their speeds immediately after the work has been done on them is:",
  "options": [
   "",
   "",
   "",
   ""
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-66",
  "unitId": "u7",
  "lessonId": "ch7-work-scalar",
  "section": "CH7",
  "page": 39,
  "exam": "",
  "stem": "Four forces are applied on a body as it makes a displacement x (see the figure). Which forces will result in a positive work:",
  "options": [
   "F1 & F2",
   "F2 & F3",
   "F3 & F4",
   "F4 & F5"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c7-67",
  "unitId": "u7",
  "lessonId": "ch7-work-scalar",
  "section": "CH7",
  "page": 40,
  "exam": "",
  "stem": "When the work done on a system is positive, it indicates that:",
  "options": [
   "Energy is transferred from the system.",
   "Energy is transferred to the system.",
   "No energy transfer occurs.",
   "The system remains unchanged."
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-68",
  "unitId": "u7",
  "lessonId": "ch7-work-scalar",
  "section": "CH7",
  "page": 40,
  "exam": "",
  "stem": "In the following Figure (if the force is in newtons and the displacement is in meters), the total work done is equal:",
  "options": [
   "800 J",
   "600 J",
   "400 J",
   "80 J"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c7-69",
  "unitId": "u7",
  "lessonId": "ch7-work-scalar",
  "section": "CH7",
  "page": 40,
  "exam": "",
  "stem": "Consider an object of mass 2 kg moved by an external force in a rough surface with coefficient of kinetic friction 0.5 to a distance 15 m. What is the work done by the friction force?",
  "options": [
   "105 J",
   "264 J",
   "- 300 J",
   "- 147 J"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-70",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 41,
  "exam": "",
  "stem": "A 650 kg elevator starts from rest. It moves upward for 3 s with constant acceleration until it reaches its cruising speed of 1.75 m/s. The average power of the elevator motor during this period is:",
  "options": [
   "6489 W",
   "2023 W",
   "5894 W",
   "3745 W"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-71",
  "unitId": "u7",
  "lessonId": "ch7-work-scalar",
  "section": "CH7",
  "page": 41,
  "exam": "",
  "stem": "An archer pulls his bowstring back 0.6 m by exerting a force that increases uniformly from zero to 230 N. The work done by the archer to pull the bow is:",
  "options": [
   "46 J",
   "69 J",
   "23 J",
   "92 J"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-72",
  "unitId": "u7",
  "lessonId": "ch7-work-scalar",
  "section": "CH7",
  "page": 41,
  "exam": "",
  "stem": "In the figure, the work done by a force F = 45 N to pull the suitcase at an angle = 50° for a distance s = 75 m is:",
  "options": [
   "2.17 kJ",
   "3.52 kJ",
   "4.11 kJ",
   "1.71 kJ"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c7-73",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 42,
  "exam": "",
  "stem": "One bullet has twice the mass of a second bullet. If both are fired so that they have the same speed, which of the following statements is true?",
  "options": [
   "The 1st bullet has twice the kinetic energy than that of the 2nd one",
   "The 2nd bullet has twice the kinetic energy than that of the 1st one",
   "The 1st bullet has 0.5 times the kinetic energy than that of the 2nd one",
   "None are true"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-74",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 42,
  "exam": "",
  "stem": "If you push a 40 kg box at a constant speed of 1.4 m/s across a horizontal floor of μk = 0.25, the rate of energy dissipation by the frictional force is:",
  "options": [
   "34 W",
   "98 W",
   "137 W",
   "173 W"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-75",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 42,
  "exam": "",
  "stem": "If a person lifts a 20 kg bucket from a well and does a 6 kJ of work, the depth of the well is: (assume the speed of the bucket is constant)",
  "options": [
   "30.6 m",
   "22.3 m",
   "15.5 m",
   "7.8 m"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-76",
  "unitId": "u7",
  "lessonId": "ch7-varying-force",
  "section": "CH7",
  "page": 43,
  "exam": "",
  "stem": "The force of an ideal spring exerts on an object is given by Fx = –kx, where x measures the displacement of the object from its equilibrium (x = 0) position. If k = 60 N/m, the work done by this force as the object moves from x = – 0.2 m to x = 0 is:",
  "options": [
   "1.9 J",
   "- 4.4 J",
   "1.2 J",
   "-2.7 J"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-77",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 43,
  "exam": "",
  "stem": "A boy pushes a box with a horizontal force of 77 N. If the box moves horizontally a total distance 42 m in 3 min with a constant speed, what is the average power generated by the child?",
  "options": [
   "22 W",
   "15 W",
   "27 W",
   "18 W"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-78",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 43,
  "exam": "",
  "stem": "At one instant a 2 kg particle has a speed of 10 m/s. At a later instant, it has a speed of 15 m/s. The work done on the particle by all the forces acting on it is:",
  "options": [
   "225 J",
   "95 J",
   "105 J",
   "125 J"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-79",
  "unitId": "u7",
  "lessonId": "ch7-work-scalar",
  "section": "CH7",
  "page": 44,
  "exam": "",
  "stem": "A force F = 2x + 5 acts on a particle, during the displacement of the particle from x =0 m to x = 2 m, the work done by the force is:",
  "options": [
   "21 J",
   "14 J",
   "18 J",
   "8 J"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-80",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 44,
  "exam": "",
  "stem": "A 3 kg block is dragged over a rough horizontal surface by a constant force of 16 N acting at an angle of 37° above the horizontal as shown. The speed of the block increases from 4 m/s to 6 m/s in a displacement of 5 m. The work done by the friction force during this displacement is:",
  "options": [
   "30 J",
   "-64 J",
   "-94 J",
   "-34 J"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c7-81",
  "unitId": "u7",
  "lessonId": "ch7-varying-force",
  "section": "CH7",
  "page": 44,
  "exam": "",
  "stem": "A graph of the force on an object is shown in figure. Determine the amount of work done by this force on the object that moves from x= 0 m to x= 6 m.",
  "options": [
   "31 J",
   "19 J",
   "22 J",
   "27 J"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c7-82",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 45,
  "exam": "",
  "stem": "A man pushes a 40 kg box with a horizontal force on a horizontal floor of kinetic friction coefficient μk=0.25, the power required to maintain a speed of 1.4 m/s is:",
  "options": [
   "137 W",
   "20 W",
   "122 W",
   "120 W"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-83",
  "unitId": "u7",
  "lessonId": "ch7-work-scalar",
  "section": "CH7",
  "page": 45,
  "exam": "",
  "stem": "A 2 kg particle has an initial velocity of (5i - 4j) m/s. Sometime later, its velocity is (7i - 3j) m/s. The work done by the resultant force during this time interval is:",
  "options": [
   "20 J",
   "17 J",
   "15 J",
   "23 J"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-84",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 45,
  "exam": "",
  "stem": "One bullet has twice the mass of a second bullet. If both are fired so that they have the same speed, which of the following statements is true?",
  "options": [
   "The 1 bullet has twice the kinctic energy than that of the 24 one",
   "The 2 bullet has twice the kinetic energy than that of the 1\" one",
   "The 15 bullet has 0.5 times the kinetic encrgy than that of the 2\" one",
   "The 2d bullet has 0.25 times the kinetic energy than that of the 1\" one"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-85",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 46,
  "exam": "",
  "stem": "A 650 kg elevator starts from rest. It moves upward for 3 s with constant acceleration until it reaches its cruising speed of 1.75 m/s. The average power of the elevator motor during this period is:",
  "options": [
   "28.9 hp",
   "20.23 hp",
   "7.92 hp",
   "37.5 hp"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-86",
  "unitId": "u7",
  "lessonId": "ch7-work-scalar",
  "section": "CH7",
  "page": 46,
  "exam": "",
  "stem": "An archer pulls his bowstring back 0.6 m by exerting a force that increases uniformly from zero to 230 N. The work done by the archer to pull the bow is:",
  "options": [
   "46 J",
   "69 J",
   "23 J",
   "92 J"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-87",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 46,
  "exam": "",
  "stem": "A child pulls a cart with a horizontal force of 77 N. If the cart moves horizontally a total distance 42 m in 3 min, what is the average power generated by the child?",
  "options": [
   "22 W",
   "15 W",
   "27 W",
   "18 W"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-88",
  "unitId": "u7",
  "lessonId": "ch7-work-scalar",
  "section": "CH7",
  "page": 47,
  "exam": "",
  "stem": "A constant force of 20 N in the negative y direction acts on a particle as it moves from the origin to the point (3i + 3j - 1k) m. The work done by the given force during this displacement is:",
  "options": [
   "+45J",
   "-30 J",
   "+30J",
   "-60J"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-90",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 47,
  "exam": "",
  "stem": "At one instant a 2 kg particle has a speed of 15 m/s. At a later instant, it has a speed of 20 m/s. The work done on the particle by all the forces acting on it is:",
  "options": [
   "225 J",
   "95J",
   "105 J",
   "175 J"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-91",
  "unitId": "u7",
  "lessonId": "ch7-work-scalar",
  "section": "CH7",
  "page": 48,
  "exam": "",
  "stem": "A force of 12 N is applied on a box at an angle of 20° with the horizontal. The work done by this force as the box moves a horizontal distance of 5 m is:",
  "options": [
   "22.3 J",
   "33.8J",
   "56.4 J",
   "78.9 J"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c7-92",
  "unitId": "u7",
  "lessonId": "ch7-kinetic-power",
  "section": "CH7",
  "page": 48,
  "exam": "",
  "stem": "What is the spring constant k of a spring that delivers a power of 50 W when released from a compression of 7.5 cm in 1 second?",
  "options": [
   "8.9 x 10 N/m 3",
   "1.9 x 10 N/m 4",
   "2.7 x 10 N/m 4",
   "8.6 x 10 N/m 3"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c8-1",
  "unitId": "u8",
  "lessonId": "ch8-potential-energy",
  "section": "CH8",
  "page": 50,
  "exam": "",
  "stem": "A box with m= 2 kg moves to the right on a frictionless surface with velocity V=6 m/s, collide with a spring (k= 2000N/m). If the spring is compressed for a distance 15 cm, the velocity of the box becomes:",
  "options": [
   "2.5 m/s",
   "3.67 m/s",
   "5.42 m/s",
   "6.34 m/s"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c8-2",
  "unitId": "u8",
  "lessonId": "ch8-potential-energy",
  "section": "CH8",
  "page": 50,
  "exam": "",
  "stem": "In the figure shown, if the ramp AB is frictionless, with height (h) of 30m, while the distance BC is rough with u =0.5. Then the velocity at the bottom at b and the distance L necessary for the block to stop are respectively: k",
  "options": [
   "24.3 m/s & 60 m",
   "60 m/s & 24.5 m",
   "30 m/s & 80 m",
   "40 m/s & 75 m"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c8-3",
  "unitId": "u8",
  "lessonId": "ch8-energy-conservation",
  "section": "CH8",
  "page": 50,
  "exam": "",
  "stem": "A boy with mass of 50 kg on a sled slides from rest down a hill of height 30m & up another. Coming to stop 10 m above his lowest point, the mechanical energy he lost is:",
  "options": [
   "-2600 J.",
   "-5400 J",
   "-6800 J",
   "9800 J"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c8-4",
  "unitId": "u8",
  "lessonId": "ch8-energy-conservation",
  "section": "CH8",
  "page": 51,
  "exam": "",
  "stem": "In an isolated system, which of the following is a correct statement of the quantity that is conserved?",
  "options": [
   "Kinetic energy",
   "Potential energy",
   "Kinetic energy plus potential energy",
   "Both kinetic energy and potential energy"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c8-5",
  "unitId": "u8",
  "lessonId": "ch8-energy-conservation",
  "section": "CH8",
  "page": 51,
  "exam": "",
  "stem": "Two objects are connected by a light string passing over a light frictionless pulley as shown in the figure. The object of mass 5 kg is released from rest. The speed of the 3kg object at the moment the 5 kg is 1m above the ground is:",
  "options": [
   "3.13 m/s",
   "3.83 m/s",
   "2.21 m/s",
   "1.25 m/s 6- 2.0-kg mass is thrown vertically upward from ground level with an initial speed of 30 m/s. The mass rises to a maximum height of 35 m above the ground level, How much work is done on the mass by air resistance between the point of projection and the point of maximum height?"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c8-7",
  "unitId": "u8",
  "lessonId": "ch8-potential-energy",
  "section": "CH8",
  "page": 52,
  "exam": "",
  "stem": "The true statement is:",
  "options": [
   "Work done by conservative force round the trip (closed path) is zero",
   "Work done by conservative force depends on the actual path.",
   "Both of the above",
   "Friction force is a conservative force"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c8-8",
  "unitId": "u8",
  "lessonId": "ch8-potential-energy",
  "section": "CH8",
  "page": 52,
  "exam": "",
  "stem": "A spring is stretched from its equilibrium position by 4 cm and has a potential energy equal to 100 J. If we stretch the same spring by 2 cm from its equilibrium position how much is its potential energy?",
  "options": [
   "200 J",
   "25 J",
   "16 J",
   "50 J"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c8-9",
  "unitId": "u8",
  "lessonId": "ch8-potential-energy",
  "section": "CH8",
  "page": 52,
  "exam": "",
  "stem": "The potential energy is the energy an object has due to:",
  "options": [
   "Its position or condition",
   "Its velocity",
   "Its composition",
   "Its atomic structure"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c8-10",
  "unitId": "u8",
  "lessonId": "ch8-energy-conservation",
  "section": "CH8",
  "page": 53,
  "exam": "",
  "stem": "The coefficient of friction between the 3 kg block and the surface, as in the figure, is 0.4. The system starts from rest. What is the speed of the 5 kg ball when it has fallen 1.50 m?",
  "options": [
   "5.22 m/s",
   "8.90 m/s",
   "3.74 m/s",
   "1.18 m/s"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c8-11",
  "unitId": "u8",
  "lessonId": "ch8-energy-conservation",
  "section": "CH8",
  "page": 53,
  "exam": "",
  "stem": "A child takes a ride on a frictionless curved slide of height 6 m. if the child starts from rest at the top, the speed of the child at the bottom is:",
  "options": [
   "10.95 m/s",
   "12.65 m/s",
   "11.83 m/s",
   "8.94 m/s"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c8-12",
  "unitId": "u8",
  "lessonId": "ch8-energy-conservation",
  "section": "CH8",
  "page": 53,
  "exam": "",
  "stem": "A block of mass 0.25 kg is placed on top of a light vertical spring of force constant 5000 N/m and pushed downward, so that the spring is compressed by 0.1 m. After the block is released from rest it travels upward and then leaves the spring. The maximum height above the point of release does it rise is:",
  "options": [
   "12 m",
   "19.6 m",
   "14.4m",
   "10 m"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c8-13",
  "unitId": "u8",
  "lessonId": "ch8-energy-conservation",
  "section": "CH8",
  "page": 54,
  "exam": "",
  "stem": "A 2.00-kg block is attached to a spring of force constant 500 N/m as in Figure. The block is pulled 5.00 cm to the right of equilibrium and released from rest. Find the speed of the block as it passes through equilibrium if the horizontal surface is frictionless",
  "options": [
   "0.95 m/s",
   "0.08 m/s",
   "0.791 m/s",
   "0.542 m/s"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c8-14",
  "unitId": "u8",
  "lessonId": "ch8-energy-conservation",
  "section": "CH8",
  "page": 54,
  "exam": "",
  "stem": "A 2 kg block slides down a frictionless incline from point A to point B. A force (magnitude P= 3 N) acts on the block between A and B, as shown. If the distance between A and B is 2 m and the kinetic energy of the block at A is 10 J, what is the kinetic energy of the block at B?",
  "options": [
   "27 J",
   "20 J",
   "24 J",
   "17 J"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c8-15",
  "unitId": "u8",
  "lessonId": "ch8-potential-energy",
  "section": "CH8",
  "page": 54,
  "exam": "",
  "stem": "A 1.5 kg object is held 1.20 m above a relaxed massless vertical spring with a spring constant of 460 N/m. The object is dropped onto the spring and compresses it. A constant air resistance force of 0.7 N acts on the object during its motion. The spring is compressed by:",
  "options": [
   "0.30 m",
   "0.62 m",
   "0.44 m",
   "0.37 m"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c8-16",
  "unitId": "u8",
  "lessonId": "ch8-energy-conservation",
  "section": "CH8",
  "page": 55,
  "exam": "",
  "stem": "A 2kg-block situated on a rough incline is connected to a spring of negligible mass with spring constant 80 N/m. The pulley is frictionless. The block is released from rest when the spring is unstretched. The block moves 20.0 cm down the incline before coming to rest. The coefficient of kinetic friction between the block and the incline is:",
  "options": [
   "0.155",
   "0.115",
   "0.179",
   "0. 242"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c8-17",
  "unitId": "u8",
  "lessonId": "ch8-energy-conservation",
  "section": "CH8",
  "page": 55,
  "exam": "",
  "stem": "When a ball rises vertically to a height h and returns to its original point of projection, the work done by the gravitational force is:",
  "options": [
   "Zero",
   "- mgh",
   "+ mgh",
   "-2mgh"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c8-18",
  "unitId": "u8",
  "lessonId": "ch8-potential-energy",
  "section": "CH8",
  "page": 55,
  "exam": "",
  "stem": "Block is given an initial velocity of 5.00 m/s up a frictionless Angle = 20.0° incline as shown. How far up the incline does the block slide before coming to rest?",
  "options": [
   "1.50 m",
   "5. 54 m",
   "3.73 m",
   "2.50 m"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c8-19",
  "unitId": "u8",
  "lessonId": "ch8-energy-conservation",
  "section": "CH8",
  "page": 56,
  "exam": "",
  "stem": "Which of the following is a conservative force? (All refer to a car on a slope.)",
  "options": [
   "The force you exert on the car pushing it uphill.",
   "The force exerted by rain drops falling on the car.",
   "The frictional force of the road on the car.",
   "The gravitational force acting on the car."
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c8-20",
  "unitId": "u8",
  "lessonId": "ch8-energy-conservation",
  "section": "CH8",
  "page": 56,
  "exam": "",
  "stem": "For a ball falling from rest down a 3h tall building, by reaching the level C, the ratio of its kinetic energy to its total mechanical energy is:",
  "options": [
   "1/2",
   "1/3",
   "1/4",
   "2/3"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c8-21",
  "unitId": "u8",
  "lessonId": "ch8-energy-conservation",
  "section": "CH8",
  "page": 56,
  "exam": "",
  "stem": "A ball is pushed from point P and it reaches point D, at what point the ball will have maximum speed?",
  "options": [
   "A",
   "B",
   "C",
   "D"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c8-22",
  "unitId": "u8",
  "lessonId": "ch8-potential-energy",
  "section": "CH8",
  "page": 57,
  "exam": "",
  "stem": "When a spring is stretched by 2 cm, the energy stored is 100 J. If it is stretched further by 2 cm, its energy increases by:",
  "options": [
   "100 J",
   "200 J",
   "300 J",
   "400 J"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c8-24",
  "unitId": "u8",
  "lessonId": "ch8-potential-energy",
  "section": "CH8",
  "page": 57,
  "exam": "",
  "stem": "A 70 kg diver steps off a 10 m tower and drops straight down into the water. If he comes to rest 5 m beneath the surface of the water, determine the average resistance force exerted by the water on the diver.",
  "options": [
   "1.12 KN",
   "2.06 KN",
   "0.69 KN",
   "3.18 KN"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c8-25",
  "unitId": "u8",
  "lessonId": "ch8-energy-conservation",
  "section": "CH8",
  "page": 58,
  "exam": "",
  "stem": "The coefficient of friction between the 3 kg block and the surface is 0.4. The system starts from rest. What is the speed of the 5 kg ball when it has fallen 1.5 m?",
  "options": [
   "7.4 m/s",
   "11.3 m/s",
   "2.3 m/s",
   "3.74 m/s"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c8-26",
  "unitId": "u8",
  "lessonId": "ch8-energy-conservation",
  "section": "CH8",
  "page": 58,
  "exam": "",
  "stem": "The two masses in the figure are released from rest. After the 3 kg mass has fallen 1.5 m, it is moving with a speed of 3.8 m/s. The work done during this time interval by the frictional force on the 2 kg mass is:",
  "options": [
   "-12 J",
   "-17 J",
   "-20 J",
   "-8 J"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c8-27",
  "unitId": "u8",
  "lessonId": "ch8-potential-energy",
  "section": "CH8",
  "page": 58,
  "exam": "",
  "stem": "A spring (k = 600 N/m) is placed in a vertical position with its lower end supported by a horizontal surface. A 2 kg block that is initially 0.4 m above the upper end of the spring is dropped from rest onto the spring. The kinetic energy of the block at the instant it has fallen 0.5 m (compressing the spring 0.1 m) is:",
  "options": [
   "5.3 J",
   "6.3 J",
   "5.8 J",
   "6.8 J"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c8-28",
  "unitId": "u8",
  "lessonId": "ch8-energy-conservation",
  "section": "CH8",
  "page": 59,
  "exam": "",
  "stem": "When a ball rises vertically to a height h and returns to its original point of projection, the work done by the gravitational force is",
  "options": [
   "+mgh",
   "0",
   "-mgh",
   "-2mgh"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c8-31",
  "unitId": "u8",
  "lessonId": "ch8-energy-conservation",
  "section": "CH8",
  "page": 60,
  "exam": "",
  "stem": "A spring (k = 600 N/m) is placed in a vertical position with its lower end supported by a horizontal surface. The upper end is depressed 20 cm, and a 4 kg block is placed on top of the depressed spring, but not attached to the spring. The system is then released from rest. How far above the point of release will the block rise:",
  "options": [
   "1.45 m",
   "0.86 m",
   "0.31 m",
   "0.72 m"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c8-32",
  "unitId": "u8",
  "lessonId": "ch8-energy-conservation",
  "section": "CH8",
  "page": 60,
  "exam": "",
  "stem": "The coefficient of friction between the 3 kg block and the surface in the figure is 0.4. The system starts from rest. What is the speed of the 5 kg ball when it has fallen 2.5 m?",
  "options": [
   "3.74 m/s",
   "1.76 m/s",
   "4.82 m/s",
   "2.28 m/s"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c8-33",
  "unitId": "u8",
  "lessonId": "ch8-energy-conservation",
  "section": "CH8",
  "page": 60,
  "exam": "",
  "stem": "A boy of mass 66 kg rides his skateboard at a local skate park. He starts from rest at the top of the track as seen in the figure and begins a descent down the frictionless track, what is his speed when he reaches at point B:",
  "options": [
   "12.5 m/s",
   "7.4 m/s",
   "9.3 m/s",
   "14.6 m/s"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c8-34",
  "unitId": "u8",
  "lessonId": "ch8-potential-energy",
  "section": "CH8",
  "page": 61,
  "exam": "",
  "stem": "A block of mass 2 kg and velocity 2 m/s slide from point A (8 m high) to B in the horizontal surface. If the horizontal surface has friction coefficient 0.4, find the distance it travels horizontally before it stops:",
  "options": [
   "23.3 m",
   "12.4 m",
   "14.3 m",
   "20.5 m"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c8-35",
  "unitId": "u8",
  "lessonId": "ch8-energy-conservation",
  "section": "CH8",
  "page": 61,
  "exam": "",
  "stem": "A 10 kg block is released from rest at 100 m above the ground. When it has fallen 50 m, its kinetic energy is:",
  "options": [
   "9800 J",
   "4900 J",
   "4200 J",
   "3600 J"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c8-36",
  "unitId": "u8",
  "lessonId": "ch8-energy-conservation",
  "section": "CH8",
  "page": 61,
  "exam": "",
  "stem": "The block is sliding on the frictionless horizontal surface as shown in the figure. The maximum compression caused by the block in the spring (spring constant k = 20 kN/m) is 10 cm. The speed of the block before it touches the spring is:",
  "options": [
   "50 m/s",
   "10 m/s",
   "20 m/s",
   "30 m/s"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c8-37",
  "unitId": "u8",
  "lessonId": "ch8-energy-conservation",
  "section": "CH8",
  "page": 62,
  "exam": "",
  "stem": "A child of mass m (25 kg) rides on an irregularly curved slide of height h (2 m) as shown in the figure. A force of kinetic friction act on the child. The child starts from rest at the top when it reaches to the bottom; his velocity is 4 m/s. The mechanical energy lose by the system is:",
  "options": [
   "290 J",
   "535 J",
   "388 J",
   "168 J"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c8-38",
  "unitId": "u8",
  "lessonId": "ch8-energy-conservation",
  "section": "CH8",
  "page": 62,
  "exam": "",
  "stem": "A box of 10 kg initially at rest is dropped from a helicopter 250 m above the ground. If work done by air resistance is 3000 J, what its final speed in m/s (just before it hits the ground)?",
  "options": [
   "66",
   "62",
   "70",
   "74"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c8-39",
  "unitId": "u8",
  "lessonId": "ch8-energy-conservation",
  "section": "CH8",
  "page": 62,
  "exam": "",
  "stem": "An object is moving with a speed of 20 m/s at position A on the track shown in the figure. This track is friction free, and there is no appreciable air resistance. What is the speed of the object at point C?",
  "options": [
   "0 m/s",
   "10.8 m/s",
   "34 m/s",
   "20 m/s"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c8-40",
  "unitId": "u8",
  "lessonId": "ch8-energy-conservation",
  "section": "CH8",
  "page": 63,
  "exam": "",
  "stem": "A 10.0-kg block is released from point A (in Figure). The track is frictionless except for the portion between points B and C , which has a length of 6.00 m. The block travels down the track, hits a spring of force constant 2250 N/m, and compresses the spring 0.300 m from its equilibrium position before coming to rest momentarily. Determine the coefficient of kinetic friction between the block and the rough surface between B and C?",
  "options": [
   "1.6",
   "0.97",
   "0.16",
   "0.33"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c8-41",
  "unitId": "u8",
  "lessonId": "ch8-potential-energy",
  "section": "CH8",
  "page": 63,
  "exam": "",
  "stem": "If the potential energy of an object of mass m is given by U (x) = -mgx + kx The force F associated with this potential energy function is: 2",
  "options": [
   "−kx + mg",
   "Kx − mg",
   "Kx + mg",
   "−kx − mg"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c8-42",
  "unitId": "u8",
  "lessonId": "ch8-potential-energy",
  "section": "CH8",
  "page": 63,
  "exam": "",
  "stem": "A 50 kg box initially at rest is pushed 3 m along a rough horizontal floor with a constant applied horizontal force of 120 N. If the coefficient of friction between the box and the floor is 0.2, the increase in internal energy in the box-floor system due to friction is:",
  "options": [
   "119 J",
   "238 J",
   "294 J",
   "388 J"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c8-43",
  "unitId": "u8",
  "lessonId": "ch8-potential-energy",
  "section": "CH8",
  "page": 64,
  "exam": "",
  "stem": "A stone of mass m sits on top a hill of height h. As it moves downhill, which of the following potential energy is true in the half way down the hill?",
  "options": [
   "U = mgh",
   "U = mgh",
   "Mgh",
   "None"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c8-44",
  "unitId": "u8",
  "lessonId": "ch8-potential-energy",
  "section": "CH8",
  "page": 64,
  "exam": "",
  "stem": "A ball with a mass of 2 kg is dropped from the top of a building that is 30 m high. What is the approximate velocity of the ball when it is 10 m above the ground?",
  "options": [
   "25 m/s",
   "14 m/s",
   "20 m/s",
   "30 m/s"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c8-45",
  "unitId": "u8",
  "lessonId": "ch8-energy-conservation",
  "section": "CH8",
  "page": 64,
  "exam": "",
  "stem": "A 45 kg boy slides from rest at the top of a rough slide of height 3 m to ground level (as in the Figure). When at ground level he is traveling at 5 m/s. How much work was done by non- conservative forces on the boy from the friction of the slide?",
  "options": [
   "562 J",
   "- 761 J",
   "- 1324 J",
   "Zero"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c8-46",
  "unitId": "u8",
  "lessonId": "ch8-energy-conservation",
  "section": "CH8",
  "page": 65,
  "exam": "",
  "stem": "A block slides across a rough horizontal table top. The work done by friction changes:",
  "options": [
   "Only the kinetic energy.",
   "Only the potential energy",
   "Only the kinetic and potential energy",
   "Only the kinetic and internal energy."
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c8-47",
  "unitId": "u8",
  "lessonId": "ch8-energy-conservation",
  "section": "CH8",
  "page": 65,
  "exam": "",
  "stem": "The block shown is released from rest when the spring is stretched a distance d. If k = 50 N/m, m = 0.50 kg, d = 10 cm, and the coefficient of kinetic friction between the block and the horizontal surface is equal to 0.25. Determine the speed of the block when it first passes through the position for which the spring is unstretched:",
  "options": [
   "71 cm/s",
   "92 cm/s",
   "61 cm/s",
   "82 cm/s"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c8-48",
  "unitId": "u8",
  "lessonId": "ch8-energy-conservation",
  "section": "CH8",
  "page": 65,
  "exam": "",
  "stem": "A spring (k = 600 N/m) is placed in a vertical position with its lower end supported by a horizontal surface. The upper end is compressed 20 cm, and a 4 kg block is placed on top of the compressed spring. The system is then released from rest. How far above the point of release will the block rise:",
  "options": [
   "46 cm",
   "31 cm",
   "41 cm",
   "20 cm"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c8-49",
  "unitId": "u8",
  "lessonId": "ch8-energy-conservation",
  "section": "CH8",
  "page": 66,
  "exam": "",
  "stem": "A simple pendulum consists of a 2 kg mass attached to a string. It is released from rest at \"X\" as shown. Neglecting all resistances, the speed at the lowest point \"Y\" is about:",
  "options": [
   "0.9 m/s",
   "6 m/s",
   "18 m/s",
   "29 m/s"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c8-50",
  "unitId": "u8",
  "lessonId": "ch8-energy-conservation",
  "section": "CH8",
  "page": 66,
  "exam": "",
  "stem": "A single conservative force F = (3i + 5j) N acts on a 4 kg particle. If the particle moves from the origin to the point having the vector position r = (2i - 3j) m. what is the change in the potential energy?",
  "options": [
   "19 J",
   "9 J",
   "-9 J",
   "-19 J"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c8-51",
  "unitId": "u8",
  "lessonId": "ch8-potential-energy",
  "section": "CH8",
  "page": 66,
  "exam": "",
  "stem": "A 2 kg block is thrown upward from a point 20 m above Earth s surface. At what height above Earth's surface will the gravitational potential energy of the Earth block system have increased by 500 J? (Neglecting air resistance)",
  "options": [
   "5.8m",
   "25m",
   "35.1m",
   "45.5 m"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c8-52",
  "unitId": "u8",
  "lessonId": "ch8-energy-conservation",
  "section": "CH8",
  "page": 67,
  "exam": "",
  "stem": "A 2 kg block slides down a frictionless incline from point A to point B. A force (magnitude P = 3 N) acts on the block between A and B, as shown. Points A and B are 2 m apart. If the kinetic energy of the block at A is 10 J, what is the kinetic energy of the block at B:",
  "options": [
   "34.6 J",
   "26.4 J",
   "23.6 J",
   "19.2 J"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c8-53",
  "unitId": "u8",
  "lessonId": "ch8-energy-conservation",
  "section": "CH8",
  "page": 67,
  "exam": "",
  "stem": "A person of mass 90 kg starts from rest to slide down a rough hill of 50 m high. The person's speed at the bottom of the hill is 20 m/s. The work done by the frictional force is:",
  "options": [
   "17640 J",
   "-14400 J",
   "13.2x10 J 5",
   "-26.1 kJ"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c8-54",
  "unitId": "u8",
  "lessonId": "ch8-potential-energy",
  "section": "CH8",
  "page": 67,
  "exam": "",
  "stem": "A container with a mass of m is lifted above the ground level to a height h and then returned back to the ground level. The work done by the gravitational force is:",
  "options": [
   "-mgh",
   "Zero",
   "Mgh",
   "–mgh/2"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c8-56",
  "unitId": "u8",
  "lessonId": "ch8-energy-conservation",
  "section": "CH8",
  "page": 68,
  "exam": "",
  "stem": "A skier starts from rest at the top of a frictionless incline (θ = 20°) of height h = 30 m (as in the figure). The speed of the skier at the bottom of the incline is:",
  "options": [
   "17.1 m/s",
   "24.2 m/s",
   "7.6 m/s",
   "32.3 m/s"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c8-57",
  "unitId": "u8",
  "lessonId": "ch8-energy-conservation",
  "section": "CH8",
  "page": 68,
  "exam": "",
  "stem": "A block of mass 2 kg is kept at rest as it compresses a horizontal spring (k=100 N/m) a distance x =10 cm. As the block is released, it travels 0.25 m on a rough horizontal surface before stopping. The coefficient of kinetic friction between surface and block is:",
  "options": [
   "0.2",
   "0.4",
   "0.1",
   "0.3"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c8-58",
  "unitId": "u8",
  "lessonId": "ch8-energy-conservation",
  "section": "CH8",
  "page": 69,
  "exam": "",
  "stem": "A 20 kg cannon ball is fired from a cannon with muzzle ( ) speed of 1000 m/s at an angle of 45° with the horizontal. A second ball is fired at an angle of 90°. Using the conservation of energy principle, the maximum height reached by the first ball is",
  "options": [
   "5.92 x 10 m 4",
   "1.85 x 10 m 4",
   "3.22 x 10 m 4",
   "2.52 x 10 m 4"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c8-59",
  "unitId": "u8",
  "lessonId": "ch8-potential-energy",
  "section": "CH8",
  "page": 69,
  "exam": "",
  "stem": "A 75 kg man climbs a wall of a building of height 6 m. His potential energy has increased by:",
  "options": [
   "4.4 kJ",
   "15.23 kJ",
   "5.15 kJ",
   "6.62 kJ"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c8-60",
  "unitId": "u8",
  "lessonId": "ch8-energy-conservation",
  "section": "CH8",
  "page": 69,
  "exam": "",
  "stem": "Three identical balls are thrown from the top of a building, all with the same initial speed as shown in the Figure. The correct statement for the speed of balls at the instant each hits the ground is:",
  "options": [
   "V1<V2<V3",
   "V1>V2>V3",
   "V1>V2<V3",
   "V1=V2=V3"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c8-61",
  "unitId": "u8",
  "lessonId": "ch8-potential-energy",
  "section": "CH8",
  "page": 70,
  "exam": "",
  "stem": "A block starts from rest at the top of a frictionless incline of height 20 m and angle 20° is sliding on a frictionless surface. At the bottom of the incline, The block encounters a horizontal surface where the coefficient of kinetic friction between the block and the ground is 0.21. How far does the block travel on the horizontal surface before coming to rest?",
  "options": [
   "82.1 m",
   "95.2 m",
   "101.4 m",
   "78.7 m"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c8-62",
  "unitId": "u8",
  "lessonId": "ch8-potential-energy",
  "section": "CH8",
  "page": 70,
  "exam": "",
  "stem": "What does the slope of a graph of U(x) versus x represent?",
  "options": [
   "The magnitude of the force on the object.",
   "The negative of the magnitude of the force on the object.",
   "The x component of the force on the object.",
   "The negative of the x component of the force on the object."
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c8-63",
  "unitId": "u8",
  "lessonId": "ch8-potential-energy",
  "section": "CH8",
  "page": 70,
  "exam": "",
  "stem": "A boy on a bicycle traveling at 10 m/s on a horizontal road stops pedaling as he starts up a hill inclined at 3 to the horizontal. If friction forces are ignored, how far up the hill does he travel before stopping? o",
  "options": [
   "97.4 m",
   "81.7 m",
   "27.3 m",
   "32.3 m"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c8-64",
  "unitId": "u8",
  "lessonId": "ch8-potential-energy",
  "section": "CH8",
  "page": 71,
  "exam": "",
  "stem": "A 75 kg man climbs the stairs to the fifth floor of a building of height 16 m. His potential energy has increased by:",
  "options": [
   "11.76 kJ",
   "15.23 kJ",
   "27.17 kJ",
   "18.04 kJ"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c8-65",
  "unitId": "u8",
  "lessonId": "ch8-energy-conservation",
  "section": "CH8",
  "page": 71,
  "exam": "",
  "stem": "Swimmers slide on two frictionless water slides as shown in the figure. Both of them drop over the same height, h, slide 1 is straight while slide 2 is curved. What is the relation between the final velocities v1 and v2?",
  "options": [
   "V1 = v2",
   "V1 > v2",
   "V1 <v2",
   "V1 = 2 v2"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c8-66",
  "unitId": "u8",
  "lessonId": "ch8-energy-conservation",
  "section": "CH8",
  "page": 71,
  "exam": "",
  "stem": "A spring (k = 600 N/m) is placed in a vertical position with its lower end supported by a horizontal surface. The upper end is depressed 20 cm, and a 4 kg block is placed on the depressed spring. The system is then released from rest. How far above the point of release will the block rise?",
  "options": [
   "0.27 m",
   "0.36 m",
   "0.22 m",
   "0.31 m"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c8-67",
  "unitId": "u8",
  "lessonId": "ch8-energy-conservation",
  "section": "CH8",
  "page": 72,
  "exam": "",
  "stem": "When a ball rises vertically to a height h and returns to its original point of projection, the work done by the gravitational force is:",
  "options": [
   "0",
   "Mgh",
   "2mgh",
   "-mgh"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c8-68",
  "unitId": "u8",
  "lessonId": "ch8-energy-conservation",
  "section": "CH8",
  "page": 72,
  "exam": "",
  "stem": "The block of mass 0.5 kg is released from rest when the spring is stretched a distance d=10 cm. If k = 50 N/m, and the coefficient of kinetic friction between the block and the horizontal surface is equal to 0.25, the speed of the block when it passes through unstretched point is:",
  "options": [
   "0.71 m/s",
   "0.61 m/s",
   "0.92 m/s",
   "0.82 m/s"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c8-69",
  "unitId": "u8",
  "lessonId": "ch8-energy-conservation",
  "section": "CH8",
  "page": 72,
  "exam": "",
  "stem": "A block of mass 0.25 kg is placed on top of a light vertical spring of force constant 5000 N/m and pushed downward, so that the spring is compressed by 0.12 m. After the block is released from rest it travels upward and then leaves the spring. The maximum height (above the point of release) the block will rise is:",
  "options": [
   "10.2 m",
   "20.4 m",
   "14.7 m",
   "30.6 m"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c8-70",
  "unitId": "u8",
  "lessonId": "ch8-energy-conservation",
  "section": "CH8",
  "page": 73,
  "exam": "",
  "stem": "A child of mass m (25 kg) rides on an irregularly curved slide of height h (2.4 m) as shown in the figure. A force of kinetic friction act on the child. The child starts from rest at the top when it reaches to the bottom; his velocity is 4 mis. The mechanical energy lose by the system is:",
  "options": [
   "290 J",
   "535 J",
   "388 J",
   "168 J"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c9-1",
  "unitId": "u9",
  "lessonId": "ch9-momentum-impulse",
  "section": "CH9",
  "page": 75,
  "exam": "",
  "stem": "A tennis player receives a shot with the ball (0.06 kg) traveling horizontally at 50 m/s and returns the shot with the ball traveling horizontally at 40 m/s in the opposite direction. the impulse delivered to the ball by the racquet is:",
  "options": [
   "4.5 N.s",
   "3.6 N.s",
   "2.1 N.s",
   "5.4 N.s"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c9-2",
  "unitId": "u9",
  "lessonId": "ch9-momentum-impulse",
  "section": "CH9",
  "page": 75,
  "exam": "",
  "stem": "A 0.1 kg ball is thrown straight up into the air with an initial speed of 16 m/s. The momentum of the ball at halfway up to its maximum height is:",
  "options": [
   "1.1 kg.m/s",
   "0.85 kg.m/s",
   "1.4 kg.m/s",
   "1.9 kg.m/s"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c9-3",
  "unitId": "u9",
  "lessonId": "ch9-collisions",
  "section": "CH9",
  "page": 75,
  "exam": "",
  "stem": "A billiard ball moving at 6 m/s strikes a stationary ball of the same mass. After the collision, the first ball moves at 4.33 m/s, at an angle of 30.0° with respect to the original line of motion. Assuming an elastic collision, the struck ball's velocity after the collision is:",
  "options": [
   "2.3 m/s",
   "1.4 m/s",
   "3.1 m/s",
   "4.8 m/s"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c9-4",
  "unitId": "u9",
  "lessonId": "ch9-momentum-impulse",
  "section": "CH9",
  "page": 76,
  "exam": "",
  "stem": "Two objects have equal kinetic energies. How do the magnitudes of their momenta compare?",
  "options": [
   "P1 < P2",
   "P1 = P2.",
   "P1 > P2",
   "Not enough information to tell"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c9-5",
  "unitId": "u9",
  "lessonId": "ch9-collisions",
  "section": "CH9",
  "page": 76,
  "exam": "",
  "stem": "Two blocks of masses M and 3M are placed on a horizontal, frictionless surface. A light spring is attached to one of them, and the blocks are pushed together with the spring between them. A cord initially holding the blocks together is burned; after this, the block of mass 3M moves to the right with a speed of 2.00 m/s. The original elastic potential energy in the spring if M = 0.5 kg?",
  "options": [
   "20 J",
   "10 J",
   "24 J",
   "12 J"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c9-6",
  "unitId": "u9",
  "lessonId": "ch9-momentum-impulse",
  "section": "CH9",
  "page": 76,
  "exam": "",
  "stem": "Two bodies A and B have the same kinetic energies and mA = 4 mB . If PA and PB are their momenta magnitudes, which of the following relations is the correct one?",
  "options": [
   "PA = 2PB",
   "PA = 4PB",
   "PA = PB /2",
   "PA = PB /4"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c9-7",
  "unitId": "u9",
  "lessonId": "ch9-momentum-impulse",
  "section": "CH9",
  "page": 77,
  "exam": "",
  "stem": "A 3.00-kg steel ball strikes a wall with a speed of 10.0 m/s at an angle of 60.0° with the surface. It bounces off with the same speed and angle. If the ball is in contact with the wall for 0.3 s, what is the magnitude of average force exerted by the wall on the ball?",
  "options": [
   "183 N",
   "173 N",
   "163 N",
   "100 N"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c9-8",
  "unitId": "u9",
  "lessonId": "ch9-collisions",
  "section": "CH9",
  "page": 77,
  "exam": "",
  "stem": "An object of mass 3 kg, with an initial velocity of 5i m/s, collides with and sticks to an object of mass 2 kg, with an initial velocity of −3j m/s. The final velocity of the composite object is (in m/s)?",
  "options": [
   "3i − 1.2j",
   "2.1i + 1.2j",
   "1.2i − 3j",
   "4.3i − 2.6j"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c9-9",
  "unitId": "u9",
  "lessonId": "ch9-momentum-impulse",
  "section": "CH9",
  "page": 77,
  "exam": "",
  "stem": "In the figure, a bullet of mass 5 g, moving with a speed of 400 m/s, hits and passes through a 1 kg block. The block, initially at rest on a frictionless horizontal surface, is connected to a spring of force constant 900 N/m. If the block moves 5 cm to the right after impact, the speed at which the bullet emerges from the block:",
  "options": [
   "50 m/s",
   "200 m/s",
   "150 m/s",
   "100 m/s"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c9-10",
  "unitId": "u9",
  "lessonId": "ch9-collisions",
  "section": "CH9",
  "page": 78,
  "exam": "",
  "stem": "An 8 kg object moving with velocity 4 m/s in the positive x-direction has a one- dimensional collision with a 2 kg object moving 3 m/s in the opposite direction. The final velocity of the 8 kg object is 2 m/s in the positive x-direction. The total kinetic energy of the two-mass system after the collision is:",
  "options": [
   "25 J",
   "41 J",
   "16 J",
   "35 J"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c9-11",
  "unitId": "u9",
  "lessonId": "ch9-collisions",
  "section": "CH9",
  "page": 78,
  "exam": "",
  "stem": "A car and a large truck traveling at the same speed make a head-on collision and stick together. Which vehicle experiences the larger change in the magnitude of momentum?",
  "options": [
   "Both vehicles.",
   "The car",
   "The truck .",
   "Impossible to determine."
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c9-12",
  "unitId": "u9",
  "lessonId": "ch9-momentum-impulse",
  "section": "CH9",
  "page": 78,
  "exam": "",
  "stem": "Two boxes are moving away from each other on a horizonal frictionless surface as shown in the Figure. The total kinetic energy and the total momentum of the two boxes are:",
  "options": [
   "54 J, 24 kg.m/s",
   "18 J, 0 kg.m/s",
   "18 J, 24 kg.m/s",
   "54 J, 0 kg.m/s"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c9-13",
  "unitId": "u9",
  "lessonId": "ch9-momentum-impulse",
  "section": "CH9",
  "page": 79,
  "exam": "",
  "stem": "A mass has a momentum of 70 kg.m/s slides on a horizontal frictionless surface. It hits a spring and compresses it till it stops in 3 sec. The magnitude of the spring average force during this time is:",
  "options": [
   "210.6 N",
   "105.1 N",
   "23.3 N",
   "17.5 N"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c9-14",
  "unitId": "u9",
  "lessonId": "ch9-collisions",
  "section": "CH9",
  "page": 79,
  "exam": "",
  "stem": "A 10 gram bullet is fired into a stationary block of wood (m2 = 5 kg). The bullet embeds in the block. The speed of the bullet-plus-wood combination immediately after the collision is 0.6 m/s. The original speed of the bullet is:",
  "options": [
   "152 m/s",
   "188 m/s",
   "256 m/s",
   "301 m/s"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c9-15",
  "unitId": "u9",
  "lessonId": "ch9-collisions",
  "section": "CH9",
  "page": 79,
  "exam": "",
  "stem": "A 1500 kg car traveling east with a speed of 25 m/s collides at an intersection with a 2500 kg van traveling north at a speed of 20 m/s, as shown in the Figure. Find the magnitude of the velocity of the wreckage after the collision, assuming that the vehicles undergo a perfectly inelastic collision:",
  "options": [
   "15.6 m/s",
   "19.2 m/s",
   "25.3 m/s",
   "28.1 m/s"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c9-16",
  "unitId": "u9",
  "lessonId": "ch9-momentum-impulse",
  "section": "CH9",
  "page": 80,
  "exam": "",
  "stem": "If a particle of mass m moves with momentum P, the kinetic energy of the particle (K) is:",
  "options": [
   "M /2p 2",
   "P /m 2",
   "P/2m",
   "P /2m 2"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c9-17",
  "unitId": "u9",
  "lessonId": "ch9-collisions",
  "section": "CH9",
  "page": 80,
  "exam": "",
  "stem": "The figures show dropping different balls onto different surfaces. In figure (a), a hard steel ball will completely rebound to its original height after striking a hard surface. In figure(b), a basketball will partially rebound after striking a soft surface. In Figure (c), a basketball will not rebound at all. In which of these figures the collision is elastic:",
  "options": [
   "Figures (b & c)",
   "Figure (a)",
   "Figure (c)",
   "Figure (b)"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c9-18",
  "unitId": "u9",
  "lessonId": "ch9-collisions",
  "section": "CH9",
  "page": 80,
  "exam": "",
  "stem": "A ball of mass m1 = 5 kg, moving to the right at a velocity of 2 m/s on a frictionless table, collides head-on with a stationary ball of mass m2 = 7.5kg. If the collision is perfect inelastic, the final velocity of the two balls after collision is:",
  "options": [
   "0.4 m/s",
   "1.6 m/s",
   "2.3 m/s",
   "0.8 m/s"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c9-19",
  "unitId": "u9",
  "lessonId": "ch9-momentum-impulse",
  "section": "CH9",
  "page": 81,
  "exam": "",
  "stem": "A golf ball strikes a hard, smooth floor at an angle of 30° and rebounds at the same angle (as in the figure). The mass of the ball is 0.047 kg, and its speed is 45 m/s just before and after striking the floor. The magnitude of the impulse applied to the golf ball by the floor is:",
  "options": [
   "2.8 N.s",
   "3.7 N.s",
   "2.8 N.s",
   "5.6 N.s"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c9-20",
  "unitId": "u9",
  "lessonId": "ch9-collisions",
  "section": "CH9",
  "page": 81,
  "exam": "",
  "stem": "A 0.5 kg sphere moving with a velocity (2 i – 3j) m/s strikes another sphere of mass 1.5 kg moving with a velocity (- i + 2 j) m/s. If the velocity of the 0.5 kg sphere after the collision is (- i + 3j) m/s, the magnitude of the final velocity of 1.5 kg sphere is:",
  "options": [
   "1.9 m/s",
   "2.4 m/s",
   "1.4 m/s",
   "0 m/s"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c9-21",
  "unitId": "u9",
  "lessonId": "ch9-collisions",
  "section": "CH9",
  "page": 81,
  "exam": "",
  "stem": "A 5 Kg object moving with velocity 7 m/s collides with and sticks to an 8 kg object initially at rest. The magnitude of the velocity of the system after the collision is:",
  "options": [
   "1.9 m/s",
   "2.7 m/s",
   "1.4 m/s",
   "1.7 m/s"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c9-22",
  "unitId": "u9",
  "lessonId": "ch9-collisions",
  "section": "CH9",
  "page": 82,
  "exam": "",
  "stem": "When two bodies of different masses collide, the impulses they exert on each other are:",
  "options": [
   "Equal for all collisions",
   "Equal but opposite only for elastic collisions.",
   "Equal but opposite for all collisions.",
   "Equal but opposite only for inelastic collisions."
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c9-23",
  "unitId": "u9",
  "lessonId": "ch9-collisions",
  "section": "CH9",
  "page": 82,
  "exam": "",
  "stem": "In a perfectly inelastic one-dimensional collision between two objects, what condition alone is necessary so that all of the original kinetic energy of the system is gone after the collision?",
  "options": [
   "The objects must have momenta with the same magnitude but opposite directions.",
   "The objects must have the same mass.",
   "The objects must have the same velocity.",
   "None"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c9-24",
  "unitId": "u9",
  "lessonId": "ch9-collisions",
  "section": "CH9",
  "page": 82,
  "exam": "",
  "stem": "An 8 kg object moving with velocity 4 m/s in the positive x direction has a one dimensional collision with a 2 kg object moving 3 m/s in the opposite direction. The final velocity of the 8 kg object is 2 m/s in the positive x direction. The total kinetic energy of the two-mass system after the collision is:",
  "options": [
   "35 J",
   "25 J",
   "29 J",
   "41 J"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c9-25",
  "unitId": "u9",
  "lessonId": "ch9-collisions",
  "section": "CH9",
  "page": 83,
  "exam": "",
  "stem": "A 7 Kg object moving with velocity 3 m/s collides with and sticks to an 8 kg object initially at rest. The magnitude of the velocity of the system after the collision is:",
  "options": [
   "1.9 m/s",
   "2.4 m/s",
   "1.4 m/s",
   "1.7 m/s"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c9-26",
  "unitId": "u9",
  "lessonId": "ch9-momentum-impulse",
  "section": "CH9",
  "page": 83,
  "exam": "",
  "stem": "A 0.5 kg rocket splits into two pieces of equal masses at an instant when it is traveling straight up at 10 m/s. If one half shoots off horizontally to the left at 20 m/s, what is the velocity of the other half immediately after the splitting?",
  "options": [
   "(10i - 20j) m/s",
   "(-20i - 20j) m/s",
   "(- 20i + 20j) m/s",
   "(20i + 20j) m/s"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c9-27",
  "unitId": "u9",
  "lessonId": "ch9-collisions",
  "section": "CH9",
  "page": 83,
  "exam": "",
  "stem": "A billiard ball moving at 5m/s strikes a stationary ball of the same mass. after the collision, the first ball moves, at 4.33 m/s, at an angle of 30° with respect to the original line of motion. Assuming an elastic glancing collision (and neglect friction), the struck ball s velocity (v ) after the collision is: 2f",
  "options": [
   "4.5 m/s",
   "2.5 m/s",
   "1.4 m/s",
   "1.7 m/s"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c9-28",
  "unitId": "u9",
  "lessonId": "ch9-collisions",
  "section": "CH9",
  "page": 84,
  "exam": "",
  "stem": "A box (m1= 3.2 kg) slides on a horizontal frictionless table and collides with an another box (m2= 2 kg) initially at rest on the edge of the table, at height h= 0.4 m. The speed of the box m1 is 3 m/s just before the collision. If the two boxes stick together, what is their kinetic energy just before they strike the floor?",
  "options": [
   "20 J",
   "36 J",
   "42 J",
   "29 J"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c9-29",
  "unitId": "u9",
  "lessonId": "ch9-collisions",
  "section": "CH9",
  "page": 84,
  "exam": "",
  "stem": "A table-tennis ball is thrown at a stationary bowling ball .The table- tennis ball makes a one dimensional elastic collision and bounces back (all ss) along the same line. After the collision the table-tennis ball (compared to the bowling ball) has",
  "options": [
   "A larger magnitude of momentum and more kinetic energy.",
   "A smaller magnitude of momentum and more kinetic energy.",
   "A larger magnitude of momentum and less kinetic energy.",
   "None"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c9-30",
  "unitId": "u9",
  "lessonId": "ch9-collisions",
  "section": "CH9",
  "page": 84,
  "exam": "",
  "stem": "A 10 g bullet is fired into a stationary block of wood (m = 5 kg). The relative motion of the bullet stops inside the block. The speed of the bullet-plus-wood combination immediately after the collision is 0.6 m/s. the original speed of the bullet is:",
  "options": [
   "301 m/s",
   "2.5 m/s",
   "233 m/s",
   "1.7 m/s"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c9-31",
  "unitId": "u9",
  "lessonId": "ch9-momentum-impulse",
  "section": "CH9",
  "page": 85,
  "exam": "",
  "stem": "A 4 kg mass moving east with a velocity of 4 m/s, when it explodes into two equal 2 kg masses. After the explosion one of the masses has a velocity of 3 m/s at a angle of 60° north of east. The magnitude of the velocity of the other mass after the explosion is:",
  "options": [
   "7.9 m/s",
   "8.9 m/s",
   "5.9 m/s",
   "7.0 m/s"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c9-32",
  "unitId": "u9",
  "lessonId": "ch9-collisions",
  "section": "CH9",
  "page": 85,
  "exam": "",
  "stem": "A 3 kg ball with an initial velocity of (4i + 3j) m/s collides with a wall and rebounds with a velocity of (-4i +3j) m/s. The impulse exerted on the ball by the wall is:",
  "options": [
   "+24i Ns",
   "-24i N s",
   "+18j Ns",
   "-18j Ns"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c9-33",
  "unitId": "u9",
  "lessonId": "ch9-momentum-impulse",
  "section": "CH9",
  "page": 85,
  "exam": "",
  "stem": "Two objects have equal kinetic energies. How do the magnitudes of their momenta compare?",
  "options": [
   "Not enough informations",
   "P1=P2.",
   "P1>P2",
   "P1:SP2"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c9-35",
  "unitId": "u9",
  "lessonId": "ch9-momentum-impulse",
  "section": "CH9",
  "page": 86,
  "exam": "",
  "stem": "A tennis player receives a shot with the ball (0.04 kg) traveling horizontally at 50 m/s and returns the shot with the ball traveling horizontally at 40 mis in the opposite direction. the impulse delivered to the ball by the racquet is:",
  "options": [
   "4.5 N.s",
   "3.6 N.s",
   "+18j Ns",
   "-18j Ns"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c9-36",
  "unitId": "u9",
  "lessonId": "ch9-momentum-impulse",
  "section": "CH9",
  "page": 86,
  "exam": "",
  "stem": "The final momentum of a system is the same as the initial momentum, if there are no",
  "options": [
   "Inelastic collisions between particles of the system",
   "Net external forces acting on particles of the system",
   "Internal forces acting between particles within the system",
   "Elastic collisions between particles within the system F - 36 - S"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c9-38",
  "unitId": "u9",
  "lessonId": "ch9-collisions",
  "section": "CH9",
  "page": 87,
  "exam": "",
  "stem": "A 2 kg object moving with a speed of 8 m/s collides perpendicularly with a wall and returns with a speed of 6 m/s in the opposite direction. If the object is in contact with the wall for 2 x 10 s, the magnitude of the average force on the object by the wall is: -3",
  "options": [
   "14 KN",
   "7 kN",
   "12 kN",
   "10 KN"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c9-39",
  "unitId": "u9",
  "lessonId": "ch9-collisions",
  "section": "CH9",
  "page": 87,
  "exam": "",
  "stem": "A 20 g bullet is fired into a stationary block of wood (m=5 kg). The bullet stops inside the block. The speed of the bullet-plus-wood combination immediately after the collision is 0.6 m/s. The original speed of the bullet is:",
  "options": [
   "301 m/s",
   "240 m/s",
   "151 m/s",
   "203 m/s F - 36 - S"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c9-43",
  "unitId": "u9",
  "lessonId": "ch9-collisions",
  "section": "CH9",
  "page": 89,
  "exam": "",
  "stem": "A 1.2-kg object moving with a speed of 8.0 m/s collides perpendicularly with a wall and emerges with a speed of 8.0 m/s in the opposite direction. If the object is in contact with the wall for 2.0 ms, what is the magnitude of the average force on the object by the wall?",
  "options": [
   "6.8 kN",
   "8.4 kN",
   "9.6 kN",
   "10.8 kN"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c9-44",
  "unitId": "u9",
  "lessonId": "ch9-collisions",
  "section": "CH9",
  "page": 89,
  "exam": "",
  "stem": "A 3.0-kg object moving in the positive x direction has a one-dimensional elastic collision with another object (having the same mass as the first one) initially at rest. After the collision the second object has a velocity of 6.0 m/s in the positive x direction. What was the initial speed of the first 3.0 kg object?",
  "options": [
   "4.5 m/s",
   "7.0 m/s",
   "6.0 m/s",
   "8.0 m/s"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c9-45",
  "unitId": "u9",
  "lessonId": "ch9-collisions",
  "section": "CH9",
  "page": 89,
  "exam": "",
  "stem": "Considering a collision of two isolated bodies; which one of the following statements is wrong:",
  "options": [
   "The total momentum in an elastic collision is conserved",
   "The total momentum in an inelastic collision is not conserved",
   "The total kinetic energy in an elastic collision is conserved",
   "None F - 36 - 1"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c9-46",
  "unitId": "u9",
  "lessonId": "ch9-collisions",
  "section": "CH9",
  "page": 90,
  "exam": "",
  "stem": "Two moving cars have the same mass of 1000 kg. On using the same system of Cartesian coordinates for the two cars, one car is seen travelling at a speed of (30i + 80j) km/hr and the other is travelling at (50i-20 j) km/hr. The two cars collide and stick together. What is magnitude of the resultant speed of the joined mass?",
  "options": [
   "50 km/hr",
   "45 km/hr",
   "68 km/hr",
   "90 km/hr"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c9-47",
  "unitId": "u9",
  "lessonId": "ch9-momentum-impulse",
  "section": "CH9",
  "page": 90,
  "exam": "",
  "stem": "A cord of 1 m length suspends vertically a wooden block of mass 999 g. A 1 g bullet travelling horizontally hits the block. If the bullet stays inside the block and the cord moves up, making a maximum angle of 60° to the vertical what was the speed ofthe bullet.",
  "options": [
   "3130 m/s",
   "254 m/s",
   "6.0 m/s",
   "557/s"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c10-1",
  "unitId": "u10",
  "lessonId": "ch10-angular-kinematics",
  "section": "CH10",
  "page": 92,
  "exam": "",
  "stem": "A rotating wheel requires 3 s to rotate through 37 revolutions. Its angular speed at the end of the 3 s interval is 98 rad/s. The angular acceleration of the wheel is:",
  "options": [
   "11.7 rad/s2",
   "4.8 rad/s2",
   "16.5 rad/s2",
   "13.7 rad/s2"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c10-2",
  "unitId": "u10",
  "lessonId": "ch10-moment-inertia",
  "section": "CH10",
  "page": 92,
  "exam": "",
  "stem": "A uniform rod of length L= 1 m and mass M, is attached at one end to a frictionless pivot and is free to rotate about the pivot in the vertical plan (as shown in the figure). The rod is released from rest in the horizontal position, the initial angular acceleration of the rod is: (take I = 1 3 ML ) 2",
  "options": [
   "3.8 rad/s2",
   "14.7 rad/s2",
   "9.8 rad/s2",
   "7.4 rad/s2"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c10-6",
  "unitId": "u10",
  "lessonId": "ch10-angular-kinematics",
  "section": "CH10",
  "page": 93,
  "exam": "",
  "stem": "Car accelerates uniformly from rest and reaches a speed of 22 m/s in 9 s. If the diameter of tire is 58 cm, find the number of revolutions the tire makes during this motion, assuming no slipping occurs:",
  "options": [
   "11.5",
   "0.29",
   "99",
   "54.3"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c10-7",
  "unitId": "u10",
  "lessonId": "ch10-torque-dynamics",
  "section": "CH10",
  "page": 94,
  "exam": "",
  "stem": "If a torque of 500 N.m is needed to turn a nut using a 0.5 m long wrench. The minimum force required is:",
  "options": [
   "500 N",
   "750 N",
   "250 N",
   "1000 N"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c10-8",
  "unitId": "u10",
  "lessonId": "ch10-moment-inertia",
  "section": "CH10",
  "page": 94,
  "exam": "",
  "stem": "A uniform rod of mass M = 1.5 kg and length L = 1 m lying on a frictionless horizontal plane is free to pivot about a vertical axis through one end. If the moment of inertia of the rod, is I = 1/3 ML and the force F = 5 N acting perpendicular to the rod in the upward direction. The resulting angular acceleration about the pivot point in rad/s is: 2 2",
  "options": [
   "5",
   "15",
   "10",
   "20"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c10-9",
  "unitId": "u10",
  "lessonId": "ch10-moment-inertia",
  "section": "CH10",
  "page": 94,
  "exam": "",
  "stem": "Four particles ( as shown in the Figure) are connected by rigid rods of negligible mass. The origin is at the center of the rectangle. If the system rotates in the xy plane about the z axis with an angular speed of 6 rad/s, the moment of inertia (I) of the system about the z axis is:",
  "options": [
   "39 kg.m2",
   "78 kg.m2",
   "120 kg.m2",
   "143 kg.m2"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c10-10",
  "unitId": "u10",
  "lessonId": "ch10-angular-kinematics",
  "section": "CH10",
  "page": 95,
  "exam": "",
  "stem": "A rigid object is rotating in a counterclockwise sense around a fixed axis. Each of the following pairs of quantities represents an initial angular position and a final angular position of the rigid object. Which of the sets can only occur if the rigid object rotates through more than 90°?",
  "options": [
   "3 rad, 3.4 rad",
   "2.4 rad, 4.5 rad",
   "1 rad, 1 rad",
   "1 rad, 2 rad"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c10-11",
  "unitId": "u10",
  "lessonId": "ch10-angular-kinematics",
  "section": "CH10",
  "page": 95,
  "exam": "",
  "stem": "Electric motor rotating a grinding wheel at 100 rev/min is switched off. With a constant negative angular acceleration of magnitude 2 rad/s , through how many radians does it turn while it is slowing down? 2",
  "options": [
   "74.2 rad",
   "27.4 rad",
   "25.6 rad",
   "34.8 rad"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c10-12",
  "unitId": "u10",
  "lessonId": "ch10-moment-inertia",
  "section": "CH10",
  "page": 95,
  "exam": "",
  "stem": "An applied force produces a total torque of 36 N.m on a wheel rotating about a fixed axis. The applied force acts for 6 sec. During this time the angular speed of the wheel increases from zero to 10 rad/s. The moment of inertia (I) of the wheel is:",
  "options": [
   "21.6 kg.m2",
   "35.4 kg.m2",
   "48.2 kg.m2",
   "62.3 kg.m2"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c10-13",
  "unitId": "u10",
  "lessonId": "ch10-moment-inertia",
  "section": "CH10",
  "page": 96,
  "exam": "",
  "stem": "A 15 kg object and a 10 kg object are suspended, joined by a cord that passes over a pulley with a radius of 10 cm and a mass of 3 kg (as in the Figure). The cord has a negligible mass and does not slip on the pulley. The pulley rotates on its axis without friction. The objects start from rest 3 m apart. Treat the pulley as a uniform disk (take the moment of inertia I = MR ), and determine the speeds of the two objects as they pass each other 2",
  "options": [
   "2.36 m/s",
   "1.45 m/s",
   "5.33 m/s",
   "8.11 m/s"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c10-14",
  "unitId": "u10",
  "lessonId": "ch10-angular-kinematics",
  "section": "CH10",
  "page": 96,
  "exam": "",
  "stem": "A boy and his cat sit on a seesaw The cat has a mass of 2 kg and sits 2 m from the center of rotation. If the boy has a mass of 15 kg, where should he sit so that the seesaw will balance?",
  "options": [
   "0.27 m",
   "0.44 m",
   "0.17 m",
   "0.64 m"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c10-15",
  "unitId": "u10",
  "lessonId": "ch10-moment-inertia",
  "section": "CH10",
  "page": 96,
  "exam": "",
  "stem": "A cable is wrapped around a solid cylinder of mass 50 kg and radius 0.06 m. We pull the free end of the cable with a constant 9N force as it turns the cylinder without friction. The cylinder is initially at rest. If the moment of inertia is MR , its angular acceleration is: 2",
  "options": [
   "9 rad/s2",
   "5 rad/s2",
   "6 rad/s2",
   "8 rad/s2 F - 40 - 2 F - 40 - 2 F - 45 - 1"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c10-16",
  "unitId": "u10",
  "lessonId": "ch10-angular-kinematics",
  "section": "CH10",
  "page": 97,
  "exam": "",
  "stem": "Amr and Omar are riding on a merry-go-round , Amr rides on a horse at the outer rim of the circular platform, twice as far from the center of the circular platform as Omar, who rides on an inner horse. When the merry-go-round is rotating at a constant angular speed, Amr s angular speed is:",
  "options": [
   "Twice Omar s",
   "The same as Omar",
   "Half as Omar s",
   "Triple Omar s"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c10-17",
  "unitId": "u10",
  "lessonId": "ch10-angular-kinematics",
  "section": "CH10",
  "page": 97,
  "exam": "",
  "stem": "A rotating wheel requires 3 s to rotate through 35 revolutions. Its angular speed at the end of the 3 s interval is 98 rad/s. The constant angular acceleration of the wheel is:",
  "options": [
   "16.45 rad/s2",
   "13.21 rad/s 2",
   "8.11 rad/s 2",
   "23.5 rad/s2"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c10-18",
  "unitId": "u10",
  "lessonId": "ch10-angular-kinematics",
  "section": "CH10",
  "page": 97,
  "exam": "",
  "stem": "A model airplane with mass 0.75 kg is tethered by a wire so that it flies in a circle 40 m in radius. The airplane engine provides a net thrust of 0.80 N perpendicular to the tethering wire. The angular acceleration of the airplane when it is in level flight is:",
  "options": [
   "0.12 rad/s2",
   "0.81 rad/s2",
   "0.037 rad/s2",
   "0.027 rad/s2"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c10-19",
  "unitId": "u10",
  "lessonId": "ch10-torque-dynamics",
  "section": "CH10",
  "page": 98,
  "exam": "",
  "stem": "An 80 N force acts at the end of a 12 cm wrench (see the figure). The torque is:",
  "options": [
   "1.36 N.m",
   "11.24 N.m",
   "8.31 N.m",
   "4.23 N.m"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c10-20",
  "unitId": "u10",
  "lessonId": "ch10-moment-inertia",
  "section": "CH10",
  "page": 98,
  "exam": "",
  "stem": "Four particles are connected by rigid rods of negligible mass. The origin is at the center of the rectangle. If the system rotates in the xy plane about the z axis with an angular speed of 6 rad/s, The rotational kinetic energy of the system is:",
  "options": [
   "3.7 kJ",
   "1.62 kJ",
   "1.32 kJ",
   "2.57 kJ"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c10-21",
  "unitId": "u10",
  "lessonId": "ch10-angular-kinematics",
  "section": "CH10",
  "page": 98,
  "exam": "",
  "stem": "A rotating wheel requires 3 s to rotate through 37 revolutions. Its angular speed at the end of the 3 s interval is 95 rad/s. The angular acceleration of the wheel is:",
  "options": [
   "11.67 rad/s2",
   "16.21 rad/s2",
   "8.11 rad/s2",
   "13.36 rad/s2"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c10-22",
  "unitId": "u10",
  "lessonId": "ch10-torque-dynamics",
  "section": "CH10",
  "page": 99,
  "exam": "",
  "stem": "The body in Fig. is pivoted at O, and two forces act on it. If r1=1.3 m, r2 = 2.15 m, F1 = 4.2 N, F2 = 4.9 N, angle 1 = 75°, and angle 2 = 60°, what is the net torque about the pivot?",
  "options": [
   "-3.85 N.m",
   "-4.5 N.m",
   "3.66 N.m",
   "-2.5 N.m"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c10-23",
  "unitId": "u10",
  "lessonId": "ch10-torque-dynamics",
  "section": "CH10",
  "page": 99,
  "exam": "",
  "stem": "According to Newton's second law, the angular acceleration experienced by an object is directly proportional to",
  "options": [
   "The object's size",
   "Its moment of inertia",
   "The net applied torque",
   "The object mass"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c10-24",
  "unitId": "u10",
  "lessonId": "ch10-moment-inertia",
  "section": "CH10",
  "page": 99,
  "exam": "",
  "stem": "If a 3000 J work is done in accelerating a fan of radius 1.5 m from rest to a linear velocity of 300 m/s. The moment of inertia of the fan is:",
  "options": [
   "1.3 kg.m2",
   "3.2 kg.m2",
   "1.5 kg.m2",
   "0.15 kg.m2"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c10-25",
  "unitId": "u10",
  "lessonId": "ch10-angular-kinematics",
  "section": "CH10",
  "page": 100,
  "exam": "",
  "stem": "A wheel starts from rest and rotates with constant angular acceleration to reach an angular speed of 12 rad/s in 3 s. The angle in radians through which it rotates in this time is:",
  "options": [
   "20 rad",
   "18 rad",
   "12 rad",
   "24 rad"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c10-26",
  "unitId": "u10",
  "lessonId": "ch10-moment-inertia",
  "section": "CH10",
  "page": 100,
  "exam": "",
  "stem": "The rigid body shown is rotated about an axis perpendicular to the paper and through the point P. If M = 0.40 kg, a = 30 cm, and b = 50 cm, the work required to take the body from rest to an angular speed of 5 rad/s is: (Neglect the mass of the connecting rods and treat the masses as particles)",
  "options": [
   "2.9 J",
   "2.6 J",
   "3.1 J",
   "3.4 J"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c10-27",
  "unitId": "u10",
  "lessonId": "ch10-moment-inertia",
  "section": "CH10",
  "page": 100,
  "exam": "",
  "stem": "A uniform rod of mass M= 1.2 kg and length L = 0.8 m, lying on a frictionless horizontal plane, is free to pivot about a vertical axis through one end, as shown. If a force (F=5 N, angle= 40°) acts as shown in the figure, the resulting angular Pivot acceleration about the pivot point is :",
  "options": [
   "10 rad/s2",
   "12 rad/s2",
   "14 rad/s2",
   "16 rad/s2"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c10-28",
  "unitId": "u10",
  "lessonId": "ch10-angular-kinematics",
  "section": "CH10",
  "page": 101,
  "exam": "",
  "stem": "A wheel rotates about a fixed axis with an initial angular velocity of 20 rad/s. During a 5 s interval the angular velocity decreases to 10 rad/s. Assume that the angular acceleration is constant during the 5 s interval. The radians that the wheel turn through during the 5 s interval is:",
  "options": [
   "65 rad",
   "18 rad",
   "12 rad",
   "75 rad"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c10-29",
  "unitId": "u10",
  "lessonId": "ch10-angular-kinematics",
  "section": "CH10",
  "page": 101,
  "exam": "",
  "stem": "A rotating wheel requires 3 s to rotate through 37 revolutions. Its angular speed at the end of the 3 s interval is 95 rad/s. The angular acceleration of the wheel is:",
  "options": [
   "11.7rad/s2",
   "4.8rad/s2",
   "16.5rad/s2",
   "13.7rad/s2"
  ],
  "correct": 0,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c10-30",
  "unitId": "u10",
  "lessonId": "ch10-moment-inertia",
  "section": "CH10",
  "page": 101,
  "exam": "",
  "stem": "A uniform rod of length L= 2 m and mass M, is attached at one end to a frictionless pivot and is free to rotate about the pivot in the vertical plan (as shown in the figure). The rod is released from rest in the horizontal position, the initial angular acceleration of the rod Pivot is: (take I = ML ) 2",
  "options": [
   "3.8 rad/s2",
   "12 rad/s2",
   "9.8 rad/s2",
   "7.4 rad/s2"
  ],
  "correct": 3,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": true
 },
 {
  "id": "sabr-c10-31",
  "unitId": "u10",
  "lessonId": "ch10-angular-kinematics",
  "section": "CH10",
  "page": 102,
  "exam": "",
  "stem": "A boy and his cat sit on a seesaw. The cat has a mass of 2 kg and sits 2 m from the center of rotation. If the boy has a mass of 9 kg, where should he sit so that the seesaw will balance?",
  "options": [
   "0.36 m",
   "0.44 m",
   "0.64 m",
   "0.55 m"
  ],
  "correct": 1,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c10-34",
  "unitId": "u10",
  "lessonId": "ch10-angular-kinematics",
  "section": "CH10",
  "page": 103,
  "exam": "",
  "stem": "A seesaw supports two people who weigh 400 N and 500 N. The fulcrum ( ) is under the center of the board. The heavier person is 1.50 m from the center. Where does the smaller person sit so the seesaw is balanced?",
  "options": [
   "1.73 m",
   "1.25 m",
   "1.88 m",
   "2.14 m"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 },
 {
  "id": "sabr-c10-38",
  "unitId": "u10",
  "lessonId": "ch10-moment-inertia",
  "section": "CH10",
  "page": 104,
  "exam": "",
  "stem": "The following particles are fastened together and to a rotation axis. Consider m = 1.2 kg and d = 40 cm What is the moment of inertia of the system about O (in kg*m )? 2",
  "options": [
   "1.69",
   "3.58",
   "2.69",
   "4.0"
  ],
  "correct": 2,
  "folder": "1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi",
  "figure": false
 }
];
