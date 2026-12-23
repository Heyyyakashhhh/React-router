import React from 'react';
import { useLoaderData } from 'react-router-dom';

const Github = () => {
   
  const profile = useLoaderData();
  return (
  <>
    <div className ="text-center m-4 p-2 bg-gray-500 text-2xl text-black">
      Github Followers : {profile.followers} 
   <div>   Profile DP : <img src={profile.avatar_url} alt="profile" className='rounded-full w-32 h-32 mx-auto mt-4'/></div>
    </div>
    </>
  );
}

export default Github;
export const githubLoader = async ()=>{
  const controller = new AbortController();
  try{
    const response = await fetch('https://api.github.com/users/Heyyyakashhhh', { signal: controller.signal });
    if (!response.ok){throw new Error('Failed to fetch data from GitHub API');}
    const data = await response.json();
    return data;
   

  }catch{
    if (error.name === 'AbortError') {
      console.log('Fetch aborted');
    } 


  }
  return () => { {
    controller.abort();
  }
}

}