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

## 03 - Enquiry Form

# | Where (file: line) | Type | Why it is wrong | MyFix |

    |         |      |     |             |           |

1 | 03-EnquiryForm.jsx: 4| React Warning | The for attribute was used instead of React's htmlFor attribute. | Wrapped the input inside the <label> element so clicking the label focuses the input.

2 | 03-EnquiryForm.jsx:7 | React Warning | The value prop makes the Course input read-only because no onChange handler is provided. | Replaced value with defaultValue to make the input editable.

3 | 03-EnquiryForm.jsx:8 |Logic Error |The disabled="false" attribute still disables the button because JSX treats the attribute's presence as true. | Removed the disabled attribute so the button is enabled and clickable.

## 04 - Student Portal Header

# | Where (file: line) | Type | Why it is wrong | MyFix |

    |         |      |     |             |           |

1 | 04-StudentPortalHeader.jsx:1 | JSX Error | The component name header starts with a lowercase letter. React treats lowercase JSX tags as HTML elements rather than custom components. | Changed header to Header.

2 | 04-StudentPortalHeader.jsx:5 | Logic Error | The CourseList component contains JSX but does not return it, so the course list is not displayed. | Added a return statement before the <ul> element.

## 05 - Trainer Card

# | Where (file: line) | Type | Why it is wrong | MyFix |

    |         |      |     |             |           |

1 |05-TrainerCard.jsx:8 | Runtime Error |The entire trainer object was rendered inside the <h3> element instead of displaying a specific property. | Changed {trainer} to {trainer.name}.

2 | 05-TrainerCard.jsx:11 | JSX Error | The Badge component was called like a regular JavaScript function instead of being rendered as a React component.|Changed {Badge("Mentor")} to <Badge label="Mentor" />.

## 06 - Dashboard Layout

# | Where (file: line) | Type | Why it is wrong | MyFix |

    |               |      |     |             |           |

1 | 06-DashboardLayout.jsx:20 | JSX / Output Issue | The // comment syntax is not valid for comments inside JSX. | Changed it to {/_ TO DO: add notifications here later _/}.

2 | 06-DashboardLayout.jsx:21 | Runtime Error | Sidebar uses .map() to display menu items, but a string was passed instead of an array. | Passed an array: menu={["Home", "Courses", "Results"]}.

3 | 06-DashboardLayout.jsx:22 | JSX / Runtime Error | {Footer} references the function instead of rendering the Footer component. | Changed it to <Footer />.

## 07 - Course Cards

# | Where (file: line) | Type | Why it is wrong | MyFix |

    |               |      |     |             |           |

1 |07-CourseCard.jsx:1 | Props Error | React passes props as a single object, but the component expects three separate arguments. | Changed the parameters to function CourseCard({ name, duration, fee }).

2 | 07-CourseCard.jsx:14 | Props Error | The prop is misspelled as duraton, so the component does not receive the expected duration value. | Changed duraton to duration.

3 | 07-CourseCard.jsx:14 | Logic Error | The fee is passed as a string. This can cause incorrect results when adding the GST amount and can make .toFixed() fail | Changed fee="18999" to fee={18999}.

## 08 - Attendance Panel

# | Where (file: line) | Type | Why it is wrong | MyFix |

    |               |      |     |             |           |

1 | 08-AttendancePanel.jsx:5 | Logic Error | The Panel component receives children but does not render them, so the nested Greeting components are not displayed | Added {children} inside the panel's <div>.

2 | 08-AttendancePanel.jsx:10 | Runtime Error | name.toUpperCase() fails when the name prop is missing because name is undefined. | Passed a name prop to the second Greeting: <Greeting name="Guest" role="Trainer" />.

## 09 - Student Profile

# | Where (file: line) | Type | Why it is wrong | MyFix |

    |               |      |     |             |           |

1 | 09-ProfileCard.jsx:15 | Props Error | The Profile component expects name, city, and age, but the Priya object was passed as a single student prop. | Used the spread operator: <Profile {...priya} />.

2 | 09-ProfileCard.jsx:16 | Logic Error | Rahul's age was passed as a string ("21"). Adding 1 could produce 211 instead of 22. | Passed age as a number: age={21}.

## 10 - Class Results

# | Where (file: line) | Type | Why it is wrong | MyFix |

    |               |      |     |             |           |

1 | 10-StudentRankList.jsx:7 | Logic Error | sort() modifies the original students array, which can affect the Roll Order list. | Used [...students].sort((a, b) => b.marks - a.marks) to sort a copy.

2 | 10-StudentRankList.jsx:11 | React Warning | The mapped list items do not have unique key props. | Added key={s.id} to each <li> element.

3 | 10-StudentRankList.jsx:20 | Logic Error | The map() callback uses curly braces without a return, so the <li> elements are not rendered. | Added return before the <li> element.


## 11 - Weekly TimeTable
# | Where (file: line) | Type | Why it is wrong | MyFix |

    |               |      |     |             |           |
1 | 11-WeeklyTimetable.jsx:9 | Logic Error | The timetable is an object, so it does not have a .length property. | Used Object.keys(timetable).length to count the weekdays.

2 | 11-WeeklyTimetable.jsx:13 | Runtime Error | The .map() method cannot be used directly on an object. | Used Object.entries(timetable).map() to iterate through the key-value pairs.

3 | 11-WeeklyTimetable.jsx:14 | React Warning | The mapped Fragment does not have a unique key. | Used <Fragment key={day}> to provide a unique key for each group.

## 12 - Reusable List
# | Where (file: line) | Type | Why it is wrong | MyFix |

    |               |      |     |             |           |
1 | 12-ReusableList.jsx:5 | React Warning | The key prop is placed on the <span> instead of the outermost mapped element, <li>. | Moved key={item[keyField]} to the <li> element.

2 | 12-ReusableList.jsx:27 | React Warning | Student names are used as keys, but Rahul appears twice, creating duplicate keys. | Changed keyField="name" to keyField="id" for students.

3 | 12-ReusableList.jsx:31 | Runtime Error | The Batches list does not receive an items prop, so items.map() fails because items is undefined. |Passed an empty array: <List items={[]} keyField="id" labelField="name" />.


## 13 - Results Cards
# | Where (file: line) | Type | Why it is wrong | MyFix |

    |               |      |     |             |           |
1 | 13-ResultCard.jsx:5 | JSX Error | The ternary operator is incomplete because it does not specify what to display when isLoggedIn is false. | Added the logged-out message using : <h3>Please log in</h3>.

2 | 13-ResultCard.jsx:7 | Logic Error | The && expression returns false when the student fails, instead of assigning the appropriate CSS class. | Changed it to className={passed ? "pass" : "fail"}.

3 | 13-ResultCard.jsx:6 | Logic Error | When pendingFees is 0, the && expression renders a stray zero in the browser. | Changed the condition to pendingFees > 0 && ... so the fees line appears only when fees are pending.

## 14 - Courses Catalogue States 
# | Where (file: line) | Type | Why it is wrong | MyFix |

    |               |      |     |             |           |
1 | 14-CourseList.jsx:3 | Logic Error | The loading condition creates JSX but does not return it, so the loading message is not displayed. | Added return before <p>Loading courses…</p>.

2 | 14-CourseList.jsx:6 | Logic Error | An empty array [] is truthy in JavaScript, so !courses does not detect an empty courses list. | Changed the condition to `!courses courses.length === 0`.

## 15 - Fee Status Badges
# | Where (file: line) | Type | Why it is wrong | MyFix |

    |               |      |     |             |           |
1 | 15-StatusBadge.jsx: if condition ( line 2) | Assignment instead of comparison | status = "paid" assigns a value instead of checking it, so every badge is displayed as Paid. | Changed = to === to compare the status correctly.

2 | 15-StatusBadge.jsx: className expression (line 9) | Operator precedence error | The class name expression evaluates incorrectly, so the correct badge colour class is not applied. | Added parentheses around the ternary condition to apply the correct class: badge red for overdue and badge orange for pending.

Expected output:
Priya – Paid (badge green)
Rahul – Pending (badge orange)
Anita – Overdue (badge red)