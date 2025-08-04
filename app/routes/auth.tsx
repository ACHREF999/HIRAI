import React, { useEffect } from 'react'
import { useNavigate ,useLocation} from 'react-router';
import { usePuterStore } from '~/lib/puter'

export const meta = ()=>([
    {title:'HIRAI | Auth'},
    {name:'description',content:'Sign into your account'}
])

const Auth = () => {
    const {isLoading,auth} = usePuterStore();
    const location = useLocation();
    const nextPage = location.search.split('next=')[1];
    const navigate = useNavigate();

    useEffect(()=>{
        
        if(auth.isAuthenticated){
            navigate(nextPage);
        }



    },[auth.isAuthenticated,nextPage])
    
    
    return (
        <main className="bg-[url('/images/bg-auth.svg')] bg-cover min-h-screen flex items-center justify-center">
            <div className="gradient-border shadow-lg">
                <section className="flex flex-col gap-8 bg-white rounded-2xl p-10">
                    <div className="flex flex-col items-center gap-2 text-center">
                        <h1>
                            Welcome
                        </h1>
                        <h2>
                            Sign In to Boost Your Hiring Chance
                        </h2>
                    </div>

                    <div>
                        {isLoading ? 
                        (
                            <button className="auth-button animate-pulse">
                                <p>
                                    Signing you in ...
                                </p>
                            </button>
                        ):
                        (<>
                        {auth.isAuthenticated ? 
                        (<button className="auth-button" onClick={auth.signOut}>
                            Log Out
                        </button>):
                        (
                        <button className="auth-button" onClick={auth.signIn}>
                            <p>Log in</p>
                        </button>
                    )}
                        </>)
                    }
                    </div>
                </section>
            </div>
        </main>
    )
}

export default Auth