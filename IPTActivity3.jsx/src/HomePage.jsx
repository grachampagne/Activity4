import './App.css'
export default function HomePage(){
    
   return (
      <div className="bg-gradient-to-tr from-orange-50 via-red-50 to-yellow-50">
         <div className="relative w-full max-w-sm">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 rounded-2xl blur opacity-30">
               <div className="bg-gradient-to-tr from-orange-50 via-red-50 to-yellow-50">
                  <h2 className="text-2xl font-bold text-gray-800 text-center mb-2">
                     1. Conditional Rendering
                  </h2>
                  <p className="text-gray-600 text-center mb-6">Answer: Use conditional rendering to show or hide components based on state or props.</p>

                   <h2 className="text-2xl font-bold text-gray-800 text-center mb-2">
                     2. UseEffects
                  </h2>
                  <p className="text-gray-600 text-center mb-6">Answer: useEffect is a React hook used to perform side effects in functional components, such as data fetching, subscriptions, or DOM manipulation.</p>

                  <h2 className="text-2xl font-bold text-gray-800 text-center mb-2">
                     3. Routing Components (BrowserRouter, Routes, Route, Link)
                  </h2>
                  <p className="text-gray-600 text-center mb-6">Answer: BrowserRouter is used to wrap the application and enable routing. Routes and Route define the different routes in the application. Link is used to navigate between different routes.</p>
               </div>
            </div>
         </div>
      </div>
   )

}