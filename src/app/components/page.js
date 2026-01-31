import Image from "next/image";




export default function Component({cardimg,head,para}) {




  return (
    <div className="flex items-center justify-center min-h-100">
      <div className="min-w-91 md:min-w-40 md:w-50 md:h-150 lg:h-auto lg:min-w-90 h-91 p-4 shadow-2xl">
      
          <div className="p-5 flex flex-col group justify-center items-center">
          <img src={`${cardimg}`}></img>
          <h4 className="font-medium underline group-hover:text-blue-700 transition duration-200 text-lg">{head}</h4>
          <p className="text-justify leading-5 mt-2">{para}</p>
          
            </div>
       
    

      </div>



    </div>
  );
}
