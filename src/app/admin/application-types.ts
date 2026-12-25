export type InternshipApplication = {
  id: string;
  created_at: string;
  full_name: string;
  email: string;
  phone: string;
  city_state: string | null;
  college: string;
  course_year: string;
  availability_period: string;
  availability_preference: string;
  cover_letter: string | null;
  cv_url: string | null;
  writing_sample_url: string | null;
  status: string;
};
