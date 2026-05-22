import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <body className="bg-slate-950">

        {/* Navbar start here */}
        <nav className="w-full h-14 bg-indigo-200 flex justify-between items-center px-4 md:px-4">
          <div className="text-2xl font-bold">PW Skills</div>
          <ul className="md:flex hidden">
            <li className="mx-[10px] font-semibold cursor-pointer">Home</li>
            <li className="mx-[10px] font-semibold cursor-pointer">About Us</li>
            <li className="mx-[10px] font-semibold cursor-pointer">
              Contact Us
            </li>
          </ul>
          <div className="hidden md:block bg-indigo-700 text-white px-2 py-2 rounded-lg cursor-pointer font-bold hover:shadow-lg  hover:scale-105 transition-all duration-300 hover:bg-gray-800 ">
            Login/SignUp
          </div>
          <div className="md:hidden text-4xl font-semibold cursor-pointer">
            <a href="#">&#8801;</a>
          </div>
        </nav>
        {/* Navbar ends here */}

        {/* Hero-Section starts here */}
        <header className="w-full h-auto">
          <img
            className="w-full hidden md:block"
            src="https://cdn.pwskills.com/assets/uploads/banners/63a18cca807628f5968f528a/web.jpg"
            alt=""
          />
          <img
            className="w-full md:hidden"
            src="https://cdn.pwskills.com/assets/uploads/banners/63a18cca807628f5968f528a/mobile.jpg"
            alt=""
          />
        </header>
        {/* Hero-Section ends here */}

        {/* Our Student Section starts here */}
        <div className="h-auto w-full flex flex-wrap flex-col items-center text-center p-10">
          <div className="w-full h-auto  flex flex-wrap flex-col items-center">
            <p className="text-indigo-700 text-2xl text-center font-bold md:text-4xl">
              "Pure Hardwork , No Shortcuts"
            </p>
            <div className="w-56 h-1 border-b-4 border-yellow-400 mt-2 rounded-xl md:mt-4 md:mb-2"></div>
          </div>

          <div className="w-full flex flex-wrap justify-evenly ">
            <div className="w-46 flex flex-col items-center mb-12 hover:shadow-lg  hover:scale-105 transition-all duration-300 cursor-pointer">
              <img
                className="w-44 h-44 bg-transparent rounded-full mt-4 mb-4"
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSc2HldBc5rJ1buyDMWHHXLVLELbgWhd7xSXw&s"
                alt=""
              />
              <p className="text-3xl font-bold text-white">600+</p>
              <p className="text-xl font-bold text-gray-500 text-center">
                Different Courses
              </p>
            </div>

            <div className="w-46 flex flex-col items-center mb-12 hover:shadow-lg  hover:scale-105 transition-all duration-300 cursor-pointer">
              <img
                className="w-44 h-44 bg-transparent rounded-full mt-4 mb-4"
                src="https://cdn-icons-png.flaticon.com/512/5850/5850276.png"
                alt=""
              />
              <p className="text-3xl font-bold text-white">700,000+</p>
              <p className="text-xl font-bold text-gray-500 text-center">
                Students Enrolled
              </p>
            </div>

            <div className="w-56 flex flex-col items-center mb-12 hover:shadow-lg  hover:scale-105 transition-all duration-300 cursor-pointer">
              <img
                className="w-44 h-44 bg-transparent rounded-full mt-4 mb-4"
                src="data:image/png;base64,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"
                alt=""
              />
              <p className="text-3xl font-bold text-white">10,000+</p>
              <p className="text-xl font-bold text-gray-500 text-center">
                Successful Transaction
              </p>
            </div>
          </div>
        </div>
        {/* Our Student Section ends here */}

        {/* Our Product Section  */}
        <div className="h-auto w-full flex flex-wrap flex-col items-center text-center p-10">
          <div className="w-full flex flex-wrap flex-col items-center">
            <p className="text-indigo-700 text-2xl text-center font-bold md:text-4xl">
              "Our Products / Serives"
            </p>
            <div className="w-50 h-1 border-b-4 border-yellow-400 mt-2 rounded-xl md:mt-4 md:mb-2"></div>
          </div>

          <div className="w-[90%] h-auto flex flex-wrap justify-around mt-10">

            <div className="w-64 flex flex-col items-center mb-12 border-white border-2 rounded-xl p-4 hover:shadow-lg  hover:scale-105 transition-all duration-300 cursor-pointer  hover:bg-gray-800 hover:text-white">
              <img
                className="w-44 h-44 bg-transparent rounded-full mt-4 mb-4"
                src="https://static.vecteezy.com/system/resources/thumbnails/002/508/740/small/alzheimers-disease-neurological-brain-loss-gradient-line-icon-free-vector.jpg"
                alt=""
              />
              <p className="text-2xl font-bold text-white">PW Skills Lab</p>
              <p className="text-center text-xl font-bold text-gray-500 mt-2">
                Supercharge your learning with PW Skills Lab's practical projects.
              </p>
            </div>

            <div className="w-64 flex flex-col items-center mb-12 border-white border-2 rounded-xl p-4 hover:shadow-lg  hover:scale-105 transition-all duration-300 cursor-pointer  hover:bg-gray-800 hover:text-white">
              <img
                className="w-44 h-44  rounded-full mt-4 mb-4"
                src="https://www.shutterstock.com/image-vector/job-portal-icon-symbol-mark-260nw-2582877745.jpg"
                alt=""
              />
              <p className="text-2xl font-bold text-white">Job Portal</p>
              <p className="text-center text-xl font-bold text-gray-500 mt-2">
                Find your dream job with PW Skills Job Portal's tailored listings.
              </p>
            </div>

            <div className="w-64 flex flex-col items-center mb-12 border-white border-2 rounded-xl p-4 hover:shadow-lg  hover:scale-105 transition-all duration-300 cursor-pointer  hover:bg-gray-800 hover:text-white">
              <img
                className="w-44 h-44 bg-transparent rounded-full mt-4 mb-4"
                src="https://thumbs.dreamstime.com/b/patient-portal-line-icon-digital-healthcare-design-isolated-vector-image-simple-style-342654001.jpg"
                alt=""
              />
              <p className="text-2xl font-bold text-white">Experience Portal</p>
              <p className="text-center text-xl font-bold text-gray-500 mt-2">
                Showcase your skills and projects on PW Skills Experience Portal.
              </p>
            </div>

             <div className="w-64 flex flex-col items-center mb-12 border-white border-2 rounded-xl p-4 hover:shadow-lg  hover:scale-105 transition-all duration-300 cursor-pointer  hover:bg-gray-800 hover:text-white">
              <img
                className="w-44 h-44 bg-transparent rounded-full mt-4 mb-4"
                src="https://media.istockphoto.com/id/1875193966/vector/referrals-affiliate-program-icon-for-web.jpg?s=612x612&w=0&k=20&c=AKs7_a2A7v5qKGmV0MZBQvF4OQgEhqTWeXWRKCsqfpk="
                alt=""
              />
              <p className="text-2xl font-bold text-white">Affiliate</p>
              <p className="text-center text-xl font-bold text-gray-500 mt-2">
                Earn by promoting PW Skills courses through our Affiliate program.
              </p>
            </div>

             <div className="w-64 flex flex-col items-center mb-12 border-white border-2 rounded-xl p-4 hover:shadow-lg  hover:scale-105 transition-all duration-300 cursor-pointer hover:bg-gray-800 hover:text-white">
              <img
                className="w-44 h-44 bg-transparent rounded-full mt-4 mb-4"
                src="https://solarpowerkevin.wordpress.com/wp-content/uploads/2015/08/aylus_individual_hall_of_fame_medal_1000x1000.png"
                alt=""
              />
              <p className="text-2xl font-bold text-white">Hall of Fame</p>
              <p className="text-center text-xl font-bold text-gray-500 mt-2">
                Hall of Fame: Celebrating Excellence in PW Skills Community.
              </p>
            </div>

          </div>
        </div>
        {/* Our product section ends here */}

        <footer className="w-full bg-gray-900 px-4 text-white pt-8 flex flex-col md:flex-row flex-wrap justify-between md:px-12">
         <div>
           <img className="w-40 h-16" src="https://blog.pwskills.com/wp-content/uploads/2023/05/PWSkills-main-4.png" alt="" />
          <p>Email Us : support@pwskills.com</p>
          <img className="w-40 h-16 mt-2" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaSPisqu_Aqrbjs9Sm7gJKjJlzxPy-yvWqsw&s" alt="" />
         </div>

         <div>
          <h2 className="font-bold text-xl mt-4 ">PW Skills</h2>
          <div className="w-32 h-1 border-b-2 border-yellow-400 rounded-2xl my-2"></div>
          <div>
            <p>About Us</p>
            <p>FAQs</p>
            <p>Privacy Policy</p>
          </div>
         </div>

          <div>
          <h2 className="font-bold text-xl mt-4 ">Products</h2>
          <div className="w-32 h-1 border-b-2 border-yellow-400 rounded-2xl my-2"></div>
          <div>
            <p>PW Skills Lab</p>
            <p>Job Portal</p>
            <p>Experience Portal</p>
            <p>Become an affiliate</p>
            <p>Hall of Fame</p>
          </div>
         </div>

          <div>
          <h2 className="font-bold text-xl mt-4 ">Links</h2>
          <div className="w-32 h-1 border-b-2 border-yellow-400 rounded-2xl my-2"></div>
          <div>
            <p>Discord Channel</p>
            <p>PW Youtube</p>
            <p>Careers</p>
          </div>
         </div>
        </footer>

      </body>
    </> 
  );
}

export default App;
