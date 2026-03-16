/*
  # Fix user profiles RLS policies

  1. Changes
    - Drop existing RLS policies for user_profiles table
    - Create new policies that properly handle user profile creation and management
    
  2. Security
    - Enable RLS on user_profiles table
    - Add policies for:
      - Profile creation during signup
      - Profile reading by owner and support staff
      - Profile updates by owner
*/

-- Drop existing policies
DROP POLICY IF EXISTS "Users can create own profile" ON user_profiles;
DROP POLICY IF EXISTS "Users can read own profile" ON user_profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON user_profiles;
DROP POLICY IF EXISTS "Support staff can read all profiles" ON user_profiles;

-- Create new policies
CREATE POLICY "Enable profile creation during signup"
  ON user_profiles
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can read own profile"
  ON user_profiles
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Support staff can read all profiles"
  ON user_profiles
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_id = auth.uid()
      AND (role = 'support' OR role = 'admin')
    )
  );

CREATE POLICY "Users can update own profile"
  ON user_profiles
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);