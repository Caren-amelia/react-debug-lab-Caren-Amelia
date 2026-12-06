## 01 - StudentIDCard

# | Where (file: line) | Type | Why it is wrong | MyFix |

        |           |     |         |               |                     |

01 | 01-StudentIDCard.jsx:4 | Compile Error |The React fragment was placed outside the return statement.| Moved the fragment inside the return statement(<></>).
02 | 01 - StudentIDCard.jsx:8| Compile Error | The <hr> element was not self closed in JSX | Changed <hr> to <hr/>
03 | 01 - StudentIDCard.jsx:5| Console Warning | The class Attribute was used instead of React's className | Changed class to className.
04 | 01 - StudentIDCard.jsx:7 | Logic Error | student.name was written as a plain text instead of displaying the object's value | Changed it to {student.name}.

## 02 - CoursesFeeSummary

# | Where (file: line) | Type | Why it is wrong | MyFix |

    |         |      |     |             |           |

1 | 02-CoursesFeeSummary.jsx:8 |JSX Error |The style attribute was given a string instead of a JavaScript object. |
Changed the style value to an object using double curly braces and camelCase properties.
2 | 02-CoursesFeeSummary.jsx:1 | Logic Error |finalfee does not match the declared variable name finalFee. |Changed it to {finalFee}.
3 | 02-CoursesFeeSummary.jsx:1 | JSX Error | if...else was used directly inside JSX, where a JavaScript expression is expected. | Replaced it with a ternary expression: {isWeekend ? "Weekend" : "Weekday"}.
