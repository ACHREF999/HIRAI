import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, type MetaArgs } from "react-router";
import NavBar from "~/components/NavBar";
import ResumeCard from "~/components/ResumeCard";
import { usePuterStore } from "~/lib/puter";

export function meta({}: MetaArgs) {
  return [
    { title: "ATS Analyzer" },
    { name: "description", content: "Boost your Hiring Rate !!" },
  ];
}

export default function Home() {
  const {kv, auth} = usePuterStore()
  const navigate = useNavigate()
  const [resumes,setResumes] = useState<Resume[]>([])
  const [loadingResumes,setLoadingResumes] = useState(false);



  useEffect(()=>{
    async function loadResumes(){
      setLoadingResumes(true)
      const resumes = (await kv.list('resume *',true))as KVItem[]
      
      
      const parsedResumes = resumes?.map(resume=>{
        return JSON.parse(resume.value) as Resume
      })
      
      setResumes(parsedResumes || [])
      setLoadingResumes(false)
    
    
    
    }


    loadResumes()
  },[])

  

  useEffect(()=>{
    if(!auth.isAuthenticated){
      navigate('/auth?next=/')
    }
  },[auth.isAuthenticated])



  return   (<main className="bg-[url('/images/bg-main.svg')] bg-cover">
    <NavBar/>
    <section className="main-section">
      <div className="page-heading py-16">
        <h1>
          Track Your Job Application Ratings
        </h1>
        {!loadingResumes && resumes?.length==0 ? (
          <h2>
              No Resumes Found Upload Your First Resume to get feedback.
          </h2>
        ):
        (
          <h2>
            Review Your Submissions and check AI-powered Feedback
          </h2>
        )}

      </div>

      {loadingResumes && (
        <div className="flex flex-col items-center justify-center">
          <img
            src="/images/resume-scan-2.gif" 
            className="w-[200px]"
          />
        </div>
      )}

    {!loadingResumes && resumes?.length>0 && (
      
        <div className="resumes-section">

        {resumes.map((resume)=>(
          <ResumeCard resume={resume} key={resume.id}/>
        ))}
      </div>

    )}

    {!loadingResumes && resumes?.length==0 && (
      <div className="flex flex-col items-center justify-center mt-10 gap-4">
        <Link
        className="primary-button w-fit text-xl font-semibold"
        to="/upload">
          Upload Resume
        </Link>
      </div>
    )}
</section>

  </main>);
}
