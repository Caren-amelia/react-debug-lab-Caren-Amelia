## 01 - StudentIDCard

# |   Where       (file: line)   |   Type   | Why it is wrong        | MyFix |

        |           |     |         |               |                     |

01 | 01-StudentIDCard.jsx:4 | Compile Error |The React fragment was placed outside the return statement.| Moved the fragment inside the return statement(<></>).
02 | 01 - StudentIDCard.jsx:8| Compile Error | The <hr> element was not self closed in JSX | Changed <hr> to <hr/>
03 | 01 - StudentIDCard.jsx:5| Console Warning | The class Attribute was used instead of React's className | Changed class to className.
04 | 01 - StudentIDCard.jsx:7 | Logic Error | student.name was written as a plain text instead of displaying the object's value | Changed it to {student.name}.
