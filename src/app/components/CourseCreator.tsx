import { useState } from 'react';
import { ArrowLeft, Plus, Trash2, Upload, Video, FileText, Save } from 'lucide-react';
import { toast } from 'sonner';

interface CourseCreatorProps {
  teacher: any;
  onBack: () => void;
}

interface Lesson {
  title: string;
  videoUrl: string;
  duration: string;
  description: string;
  keyPoints: string[];
}

interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export function CourseCreator({ teacher, onBack }: CourseCreatorProps) {
  const [step, setStep] = useState<'info' | 'lessons' | 'quiz'>('info');
  const [courseData, setCourseData] = useState({
    title: '',
    category: '',
    description: '',
    duration: '',
    color: 'from-blue-500 to-cyan-500'
  });

  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [currentLesson, setCurrentLesson] = useState<Lesson>({
    title: '',
    videoUrl: '',
    duration: '',
    description: '',
    keyPoints: ['']
  });

  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState<QuizQuestion>({
    question: '',
    options: ['', '', '', ''],
    correctAnswer: 0,
    explanation: ''
  });

  const [passingScore, setPassingScore] = useState(70);

  const categories = [
    { value: 'theory', label: 'Music Theory' },
    { value: 'practical', label: 'Practical Skills' },
    { value: 'production', label: 'Digital Production' }
  ];

  const colorOptions = [
    { value: 'from-blue-500 to-cyan-500', label: 'Blue' },
    { value: 'from-purple-500 to-pink-500', label: 'Purple' },
    { value: 'from-green-500 to-emerald-500', label: 'Green' },
    { value: 'from-orange-500 to-red-500', label: 'Orange' },
    { value: 'from-yellow-500 to-orange-500', label: 'Yellow' },
    { value: 'from-indigo-500 to-purple-500', label: 'Indigo' }
  ];

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setCurrentLesson({ ...currentLesson, videoUrl: url });
      toast.success('Video uploaded successfully!');
    }
  };

  const addLesson = () => {
    if (!currentLesson.title || !currentLesson.videoUrl) {
      toast.error('Please fill in lesson title and upload a video');
      return;
    }

    setLessons([...lessons, currentLesson]);
    setCurrentLesson({
      title: '',
      videoUrl: '',
      duration: '',
      description: '',
      keyPoints: ['']
    });
    toast.success('Lesson added!');
  };

  const addQuestion = () => {
    if (!currentQuestion.question || currentQuestion.options.some(opt => !opt)) {
      toast.error('Please fill in all question fields');
      return;
    }

    setQuizQuestions([...quizQuestions, currentQuestion]);
    setCurrentQuestion({
      question: '',
      options: ['', '', '', ''],
      correctAnswer: 0,
      explanation: ''
    });
    toast.success('Question added!');
  };

  const saveCourse = () => {
    if (!courseData.title || lessons.length === 0) {
      toast.error('Course must have a title and at least one lesson');
      return;
    }

    const courseId = courseData.title.toLowerCase().replace(/\s+/g, '-') + '-' + Date.now();
    const newCourse = {
      id: courseId,
      ...courseData,
      teacherEmail: teacher.email,
      teacherName: teacher.name,
      lessonCount: lessons.length,
      lessons,
      quiz: {
        passingScore,
        questions: quizQuestions
      },
      enrolledStudents: 0,
      createdAt: new Date().toISOString()
    };

    const teacherCourses = JSON.parse(localStorage.getItem('teacherCourses') || '{}');
    teacherCourses[courseId] = newCourse;
    localStorage.setItem('teacherCourses', JSON.stringify(teacherCourses));

    toast.success('Course published successfully!');
    onBack();
  };

  if (step === 'info') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8">
        <div className="max-w-3xl mx-auto px-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Dashboard
          </button>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <h1 className="text-3xl mb-6">Create New Course</h1>

            <div className="space-y-6">
              <div>
                <label className="block text-sm mb-2">Course Title *</label>
                <input
                  type="text"
                  value={courseData.title}
                  onChange={(e) => setCourseData({ ...courseData, title: e.target.value })}
                  placeholder="e.g., Advanced Jazz Theory"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm mb-2">Category *</label>
                  <select
                    value={courseData.category}
                    onChange={(e) => setCourseData({ ...courseData, category: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="">Select category</option>
                    {categories.map((cat) => (
                      <option key={cat.value} value={cat.value}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm mb-2">Theme Color</label>
                  <select
                    value={courseData.color}
                    onChange={(e) => setCourseData({ ...courseData, color: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    {colorOptions.map((color) => (
                      <option key={color.value} value={color.value}>
                        {color.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm mb-2">Estimated Duration</label>
                <input
                  type="text"
                  value={courseData.duration}
                  onChange={(e) => setCourseData({ ...courseData, duration: e.target.value })}
                  placeholder="e.g., 8 hours"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm mb-2">Course Description *</label>
                <textarea
                  value={courseData.description}
                  onChange={(e) => setCourseData({ ...courseData, description: e.target.value })}
                  placeholder="Describe what students will learn in this course..."
                  rows={4}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                />
              </div>

              <button
                onClick={() => setStep('lessons')}
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-lg hover:opacity-90 transition-opacity"
              >
                Next: Add Lessons
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'lessons') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8">
        <div className="max-w-5xl mx-auto px-4">
          <button
            onClick={() => setStep('info')}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Course Info
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl mb-6">Add Lesson</h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm mb-2">Lesson Title *</label>
                  <input
                    type="text"
                    value={currentLesson.title}
                    onChange={(e) => setCurrentLesson({ ...currentLesson, title: e.target.value })}
                    placeholder="e.g., Introduction to Chord Progressions"
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2">Video Upload *</label>
                  <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center hover:border-indigo-500 transition-colors">
                    <input
                      type="file"
                      accept="video/*"
                      onChange={handleVideoUpload}
                      className="hidden"
                      id="video-upload"
                    />
                    <label htmlFor="video-upload" className="cursor-pointer">
                      <Video className="w-12 h-12 text-slate-400 mx-auto mb-2" />
                      <div className="text-sm text-slate-600">
                        {currentLesson.videoUrl ? (
                          <span className="text-green-600">Video uploaded ✓</span>
                        ) : (
                          <>
                            Click to upload video
                            <div className="text-xs text-slate-500 mt-1">MP4, MOV, AVI up to 500MB</div>
                          </>
                        )}
                      </div>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-sm mb-2">Duration</label>
                  <input
                    type="text"
                    value={currentLesson.duration}
                    onChange={(e) => setCurrentLesson({ ...currentLesson, duration: e.target.value })}
                    placeholder="e.g., 15:30"
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2">Description</label>
                  <textarea
                    value={currentLesson.description}
                    onChange={(e) => setCurrentLesson({ ...currentLesson, description: e.target.value })}
                    placeholder="What will students learn in this lesson?"
                    rows={3}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2">Key Points</label>
                  {currentLesson.keyPoints.map((point, index) => (
                    <div key={index} className="flex gap-2 mb-2">
                      <input
                        type="text"
                        value={point}
                        onChange={(e) => {
                          const newPoints = [...currentLesson.keyPoints];
                          newPoints[index] = e.target.value;
                          setCurrentLesson({ ...currentLesson, keyPoints: newPoints });
                        }}
                        placeholder={`Key point ${index + 1}`}
                        className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                      {index === currentLesson.keyPoints.length - 1 && (
                        <button
                          onClick={() =>
                            setCurrentLesson({
                              ...currentLesson,
                              keyPoints: [...currentLesson.keyPoints, '']
                            })
                          }
                          className="px-3 py-2 bg-indigo-100 text-indigo-600 rounded-lg hover:bg-indigo-200"
                        >
                          <Plus className="w-5 h-5" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>

                <button
                  onClick={addLesson}
                  className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  Add Lesson
                </button>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl mb-6">
                Course Lessons ({lessons.length})
              </h2>

              {lessons.length === 0 ? (
                <div className="text-center py-12 text-slate-500">
                  <FileText className="w-16 h-16 mx-auto mb-4 text-slate-300" />
                  <p>No lessons added yet</p>
                </div>
              ) : (
                <div className="space-y-3 mb-6">
                  {lessons.map((lesson, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 border border-slate-200 rounded-lg"
                    >
                      <div className="flex-1">
                        <div className="font-semibold">Lesson {index + 1}: {lesson.title}</div>
                        <div className="text-sm text-slate-600">{lesson.duration}</div>
                      </div>
                      <button
                        onClick={() => setLessons(lessons.filter((_, i) => i !== index))}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <button
                onClick={() => setStep('quiz')}
                disabled={lessons.length === 0}
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next: Add Quiz Questions
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8">
      <div className="max-w-5xl mx-auto px-4">
        <button
          onClick={() => setStep('lessons')}
          className="flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Lessons
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl mb-6">Add Quiz Question</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-2">Question *</label>
                <textarea
                  value={currentQuestion.question}
                  onChange={(e) => setCurrentQuestion({ ...currentQuestion, question: e.target.value })}
                  placeholder="Enter your question..."
                  rows={3}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                />
              </div>

              <div>
                <label className="block text-sm mb-2">Options *</label>
                {currentQuestion.options.map((option, index) => (
                  <div key={index} className="flex items-center gap-2 mb-2">
                    <input
                      type="radio"
                      checked={currentQuestion.correctAnswer === index}
                      onChange={() => setCurrentQuestion({ ...currentQuestion, correctAnswer: index })}
                      className="w-4 h-4"
                    />
                    <input
                      type="text"
                      value={option}
                      onChange={(e) => {
                        const newOptions = [...currentQuestion.options];
                        newOptions[index] = e.target.value;
                        setCurrentQuestion({ ...currentQuestion, options: newOptions });
                      }}
                      placeholder={`Option ${index + 1}`}
                      className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                ))}
                <p className="text-xs text-slate-500 mt-2">Select the correct answer by clicking the radio button</p>
              </div>

              <div>
                <label className="block text-sm mb-2">Explanation</label>
                <textarea
                  value={currentQuestion.explanation}
                  onChange={(e) => setCurrentQuestion({ ...currentQuestion, explanation: e.target.value })}
                  placeholder="Explain why this is the correct answer..."
                  rows={2}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                />
              </div>

              <button
                onClick={addQuestion}
                className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
              >
                <Plus className="w-5 h-5" />
                Add Question
              </button>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl mb-6">
              Quiz Questions ({quizQuestions.length})
            </h2>

            <div className="mb-6">
              <label className="block text-sm mb-2">Passing Score (%)</label>
              <input
                type="number"
                value={passingScore}
                onChange={(e) => setPassingScore(Number(e.target.value))}
                min="0"
                max="100"
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {quizQuestions.length === 0 ? (
              <div className="text-center py-12 text-slate-500">
                <FileText className="w-16 h-16 mx-auto mb-4 text-slate-300" />
                <p>No questions added yet</p>
                <p className="text-sm mt-2">Add at least one question to complete the course</p>
              </div>
            ) : (
              <div className="space-y-3 mb-6 max-h-96 overflow-y-auto">
                {quizQuestions.map((q, index) => (
                  <div
                    key={index}
                    className="p-4 border border-slate-200 rounded-lg"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="font-semibold">Q{index + 1}: {q.question}</div>
                        <div className="text-sm text-green-600 mt-1">
                          Answer: {q.options[q.correctAnswer]}
                        </div>
                      </div>
                      <button
                        onClick={() => setQuizQuestions(quizQuestions.filter((_, i) => i !== index))}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <button
              onClick={saveCourse}
              className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
            >
              <Save className="w-5 h-5" />
              Publish Course
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
