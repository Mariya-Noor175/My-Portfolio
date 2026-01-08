// import React from 'react'
// import { motion } from 'framer-motion'
// import { assets } from '../assets/assets'

// const About = () => {
//   return (
//     <motion.div 
//     initial={{opacity:0, y:-50}}
//         whileInView={{opacity:1, y:0}}
//         transition={{duration:0.6, ease: 'easeOut'}}
//         viewport={{once:true}}
//         id='about'
//         className='py-20 bg-dark-200'
//         >
//           <div className='container mx-0 px-6'>
//             <h2 className='text-3xl font-bold text-center mb-4'>About 
//                    <span className='text-purple-500'>Me</span>
//             </h2>
//             <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>Get to know more about my background and passion.</p>
//             <div className='flex flex-col md:flex-row items-center gap-12'>
//               <div className='md:w-1/2 rounded-2xl overflow-hidden'>
//               <motion.img 
//               initial={{opacity:0, y:50}}
//               whileInView={{opacity:1, y:0}}
//               transition={{duration:0.9, ease: 'easeOut'}}
//               viewport={{once:false, amount:0.2}}
//               className='w-full h-full object-cover'
//               src={assets.profileImg} alt="Profile" />
//               </div>
//               <motion.div 
//               initial={{opacity:0, y:-50}}
//               whileInView={{opacity:1, y:0}}
//               transition={{duration:0.6, ease: 'easeOut'}}
//               viewport={{once:true}}
//               className='md:w-1/2'>
//                 <div className='rounded-2xl p-8'>
//                   <h3 className='text-2xl font-semibold mb-6'>My Journy</h3>
//                   <p className='text-gray-300 mb-6'>I am a passionate full-stack developer. My journey started with basic HTML/CSS website and has evolved into building complex web applications with modern framework.The skills which I have is HTML, CSS, Javascript, Python, Django, React. </p>
//                   <p className='text-gray-300 mb-6'>When I'm not coding, you can find me exploring new technologies, contributing to projects.I beleive in continuous learning and pushing the boundaries of what's possible on the web.</p>

//                 </div>

//               </motion.div>
//               </div>

//             </div>

//           </div>

//     </motion.div>
//   )
// }

// export default About
import React from 'react'
import { motion } from 'framer-motion'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: -50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true }}
      id='about'
      className='py-20 bg-dark-200'
    >
      <div className='container mx-auto px-6'>

        <h2 className='text-3xl font-bold text-center mb-4'>
          About <span className='text-purple-500'>Me</span>
        </h2>
        
        <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16 text-2xl'>
          Get to know more about my background and passion.
        </p>

        <div className='flex flex-col md:flex-row items-center gap-12'>

          {/* LEFT SIDE IMAGE */}
          <div className='md:w-1/2 rounded-2xl overflow-hidden'>
            <motion.img 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              viewport={{ once: false, amount: 0.2 }}
              className='w-full h-full object-cover'
              src={assets.profileImg}
              alt="Profile"
            />
          </div>

          {/* RIGHT SIDE CONTENT */}
          <motion.div 
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            viewport={{ once: true }}
            className='md:w-1/2'
          >
            <div className='rounded-2xl p-8'>
              <h3 className='text-4xl font-semibold mb-6'>My Journey</h3>

              <p className='text-gray-300 mb-6 text-lg'>
               I am a passionate full-stack developer. My journey started with basic HTML/CSS website and has evolved into building complex web applications with modern framework.The skills which I have is HTML, CSS, Javascript, Python, Django, React. I made two projects- one is College-Connect using Python and Django (where I have written all the things about my college i.e.,when college started, about college,picture, events, activities,alumni, I made all the pages.). Another one is E-Commerce website using React. And the third is this Portfolio which i am making using React.
              </p>

              <p className='text-gray-300 text-lg'>
               When I'm not coding, you can find me exploring new technologies, contributing to projects.I beleive in continuous learning and pushing the boundaries of what's possible on the web.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </motion.div>
  )
}

export default About
