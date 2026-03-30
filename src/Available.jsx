import { useState } from "react";

function Available () {
    const [selectedCourses, setSelectedCourses] = useState([]);
    
    function Enrollbutton(courseName,coursePrice) {
        if(selectedCourses.some(course => course.name===courseName)){
            
            console.log("Course already enrolled");
        }
        else {
            console.log(courseName +  " enrolled");
            setSelectedCourses([...selectedCourses,
                {
                    name:courseName,
                    price:coursePrice
                }
            ]);
        }
    }

 function removeCourse(courseName){
    setSelectedCourses(
        selectedCourses.filter((course)=> course.name !== courseName)
    );
     
 }

 const totalPrice = selectedCourses.reduce(
    (total,course) => total + Number(course.price.replace("$","")),
    0
 )

 const handleCheckout = () => {
    const upiId = "pavi23246@oksbi";   // replace with your UPI ID
    const name = "Course Payment";
    const amount = totalPrice;
  
    const url = `upi://pay?pa=${upiId}&pn=${name}&am=${amount}&cu=INR`;
  
    window.location.href = url;
  };
    return (
        <div className="AvailableCourse">
        <table>
            <caption>Available Courses</caption>
         <thead>
            <tr>
                <th>Course Name</th>
                <th>Price</th>
                <th>Action</th>
             </tr>
         </thead>
         <tbody>
            <tr>
                <td>HTML </td>
                <td>$199</td>
                <td><button onClick ={()=> Enrollbutton("HTML","$199")}>Enroll</button></td>
            </tr>

            <tr>
                <td>CSS</td>
                <td>$299</td>
                <td><button onClick = {()=>Enrollbutton("CSS","$299")}>Enroll</button></td>
                
            </tr>

            <tr>
                <td>JavaScript</td>
                <td>$500</td>
                <td><button onClick = {()=>Enrollbutton("JavaScript","$500")}>Enroll</button></td>
            </tr>

            <tr>
                <td>React</td>
                <td>$500</td>
                <td><button onClick = {()=>Enrollbutton("React","$500")}>Enroll</button></td>
            </tr>

            <tr>
                <td>Bootstrap</td>
                <td>$100</td>
                <td><button onClick = {()=>Enrollbutton("Bootstrap","$100")}>Enroll</button></td>
            </tr>
            </tbody>
        </table>

        <hr className="hr"></hr>
        
            <table>
               <caption className="select-course">Selected Courses</caption> 
            <tbody>  
                {selectedCourses.map((course,index) => (
              <tr key={index}>
                <td>{course.name}</td>
                <td>{course.price}</td>
                <td>
                  <button className="removeBtn" onClick={() => removeCourse(course.name)}>Remove</button>
               </td>
               </tr>
               ))}

                <tr>
                <td colSpan="3">
                    <p>Total Price: ${totalPrice}</p></td>
                </tr>

                <tr>
                    <td colSpan="3">
                        <button className="checkoutBtn"onClick={handleCheckout} >CheckOut</button></td>
                </tr>
            
            </tbody>
          </table>
          
       
        </div>

    )
}





export default Available;