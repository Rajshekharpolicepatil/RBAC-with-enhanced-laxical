'use client'
import { TextAnimationProps } from '@/payload-types'
import { motion } from 'motion/react'
import VariableFontHoverByRandomLetter from './Components/LetterSwapForward'

export const TextAnimation: React.FC<TextAnimationProps> = ({ animations }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-8">
      <div className="max-w-6xl mx-auto bg-white rounded-lg shadow-xl p-12">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-light text-gray-400 mb-6">
            Pattem Group a diversified business ecosystem built for long term
          </h1>
          <p className="text-gray-700 text-lg max-w-3xl mx-auto leading-relaxed">
            Pattem Group is a diversified business ecosystem shaped by strong fundamentals
            disciplined leadership and a commitment to creating long term value. What began as a
            single venture has
          </p>
        </div>

        {/* Pattem Digital Card */}
        <div className="mb-16">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-1 border-l-4 border-gray-300 pl-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Pattem Digital</h2>
              <p className="text-gray-700 leading-relaxed">
                Pattem Digital stands as the flagship venture of Pattem Group and reflects the
                clarity discipline and problem solving mindset that guide Vidyasagar Pattem as a
                leader. The company focuses on building modern digital products that are intuitive
                scalable and grounded in strong engineering fundamentals.
              </p>
            </div>
            <div className="w-full md:w-80 h-64 bg-gradient-to-br from-gray-300 to-gray-400 rounded-2xl shadow-lg transform rotate-2"></div>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-gray-300"></div>

          {/* Timeline Points */}
          <div className="flex justify-between items-start relative pt-8">
            {/* 2007 */}
            <div className="flex flex-col items-center">
              <div className="absolute -top-3 w-3 h-3 bg-red-500 rounded-full"></div>
              <span className="text-2xl font-bold text-red-500">2007</span>
            </div>

            {/* 2010 */}
            <div className="flex flex-col items-center">
              <div className="absolute -top-3 w-3 h-3 bg-gray-400 rounded-full"></div>
              <span className="text-2xl font-bold text-gray-400">2010</span>
              <div className="flex gap-4 mt-8">
                <div className="w-16 h-16 bg-gray-300 rounded"></div>
                <div className="w-16 h-16 bg-gray-300 rounded"></div>
              </div>
            </div>

            {/* 2015 */}
            <div className="flex flex-col items-center">
              <div className="absolute -top-3 w-3 h-3 bg-gray-400 rounded-full"></div>
              <span className="text-2xl font-bold text-gray-400">2015</span>
            </div>

            {/* 2018 */}
            <div className="flex flex-col items-center">
              <div className="absolute -top-3 w-3 h-3 bg-gray-400 rounded-full"></div>
              <span className="text-2xl font-bold text-gray-400">2018</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
