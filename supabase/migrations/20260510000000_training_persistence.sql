-- ============================================================
-- Iron Soul — Training Persistence Schema
-- ============================================================

-- ────────────────────────────────────────────────────────────
-- FUNCTION: update_updated_at_column (trigger helper)
-- Defined in an earlier migration but CREATE OR REPLACE is safe.
-- ────────────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$;


-- ────────────────────────────────────────────────────────────
-- TABLE: user_training_profiles
-- Stores onboarding answers (1:1 with auth.users).
-- ────────────────────────────────────────────────────────────
CREATE TABLE public.user_training_profiles (
    id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id          UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    age              INT NOT NULL,
    gender           TEXT NOT NULL CHECK (gender IN ('male', 'female', 'other')),
    height_cm        NUMERIC(5,1) NOT NULL,
    weight_kg        NUMERIC(5,1) NOT NULL,
    level            TEXT NOT NULL CHECK (level IN ('Beginner', 'Intermediate', 'Advanced')),
    goal             TEXT NOT NULL CHECK (goal IN ('LeanMuscle', 'FatLoss', 'Recomp')),
    days_per_week    INT NOT NULL CHECK (days_per_week BETWEEN 3 AND 6),
    session_minutes  INT NOT NULL CHECK (session_minutes IN (45, 60, 75)),
    equipment        TEXT NOT NULL CHECK (equipment IN ('FullGym', 'Dumbbells', 'HomeGym')),
    weak_areas       TEXT[] NOT NULL DEFAULT '{}',
    created_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT user_training_profiles_user_id_key UNIQUE (user_id)
);

CREATE INDEX user_training_profiles_user_id_idx
    ON public.user_training_profiles (user_id);

ALTER TABLE public.user_training_profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own training profile"
    ON public.user_training_profiles FOR SELECT TO authenticated
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own training profile"
    ON public.user_training_profiles FOR INSERT TO authenticated
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own training profile"
    ON public.user_training_profiles FOR UPDATE TO authenticated
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

CREATE TRIGGER update_user_training_profiles_updated_at
    BEFORE UPDATE ON public.user_training_profiles
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


-- ────────────────────────────────────────────────────────────
-- TABLE: training_plans
-- Stores the generated 6-week plan as JSONB.
-- Partial unique index enforces one active plan per user.
-- ────────────────────────────────────────────────────────────
CREATE TABLE public.training_plans (
    id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id       UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    plan_data     JSONB NOT NULL,
    plan_version  INT NOT NULL DEFAULT 1,
    current_week  INT NOT NULL DEFAULT 1 CHECK (current_week BETWEEN 1 AND 6),
    is_active     BOOLEAN NOT NULL DEFAULT true,
    started_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- One active plan per user at a time
CREATE UNIQUE INDEX training_plans_one_active_per_user
    ON public.training_plans (user_id)
    WHERE is_active = true;

CREATE INDEX training_plans_user_id_idx
    ON public.training_plans (user_id);

ALTER TABLE public.training_plans ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own training plans"
    ON public.training_plans FOR SELECT TO authenticated
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own training plans"
    ON public.training_plans FOR INSERT TO authenticated
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own training plans"
    ON public.training_plans FOR UPDATE TO authenticated
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

CREATE TRIGGER update_training_plans_updated_at
    BEFORE UPDATE ON public.training_plans
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


-- ────────────────────────────────────────────────────────────
-- TABLE: workout_sessions
-- One row per completed training day.
-- Unique on (user_id, plan_id, week_number, day_id) so a
-- double-fire on FINISH_WORKOUT never creates a duplicate row.
-- ────────────────────────────────────────────────────────────
CREATE TABLE public.workout_sessions (
    id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id       UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    plan_id       UUID NOT NULL REFERENCES public.training_plans(id) ON DELETE CASCADE,
    week_number   INT NOT NULL CHECK (week_number BETWEEN 1 AND 6),
    day_id        TEXT NOT NULL,
    completed_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT workout_sessions_unique_per_day
        UNIQUE (user_id, plan_id, week_number, day_id)
);

CREATE INDEX workout_sessions_user_id_idx
    ON public.workout_sessions (user_id);

CREATE INDEX workout_sessions_plan_id_idx
    ON public.workout_sessions (plan_id);

-- For streak calculation: user's sessions ordered by date
CREATE INDEX workout_sessions_completed_at_idx
    ON public.workout_sessions (user_id, completed_at DESC);

ALTER TABLE public.workout_sessions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own workout sessions"
    ON public.workout_sessions FOR SELECT TO authenticated
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own workout sessions"
    ON public.workout_sessions FOR INSERT TO authenticated
    WITH CHECK (auth.uid() = user_id);


-- ────────────────────────────────────────────────────────────
-- TABLE: set_logs
-- One row per logged set within a session.
-- Unique on (session_id, exercise_id, set_index) so Phase 3
-- can upsert (re-logging a set updates rather than duplicates).
-- user_id is denormalized here to avoid joins on hot read paths.
-- ────────────────────────────────────────────────────────────
CREATE TABLE public.set_logs (
    id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id   UUID NOT NULL REFERENCES public.workout_sessions(id) ON DELETE CASCADE,
    user_id      UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    exercise_id  TEXT NOT NULL,
    set_index    INT NOT NULL,
    weight_kg    NUMERIC(6,2),
    reps         INT,
    effort       TEXT CHECK (effort IN ('Easy', 'Normal', 'Hard')),
    created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT set_logs_unique_per_set
        UNIQUE (session_id, exercise_id, set_index)
);

CREATE INDEX set_logs_session_id_idx
    ON public.set_logs (session_id);

CREATE INDEX set_logs_user_id_idx
    ON public.set_logs (user_id);

-- For progression queries: all sets for a given exercise across sessions
CREATE INDEX set_logs_exercise_lookup_idx
    ON public.set_logs (user_id, exercise_id);

ALTER TABLE public.set_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own set logs"
    ON public.set_logs FOR SELECT TO authenticated
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own set logs"
    ON public.set_logs FOR INSERT TO authenticated
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own set logs"
    ON public.set_logs FOR UPDATE TO authenticated
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own set logs"
    ON public.set_logs FOR DELETE TO authenticated
    USING (auth.uid() = user_id);


-- ────────────────────────────────────────────────────────────
-- TABLE: body_measurements
-- Progress tracking entries. One entry per user per calendar
-- day (unique on user_id + measured_at).
-- ────────────────────────────────────────────────────────────
CREATE TABLE public.body_measurements (
    id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id       UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    measured_at   DATE NOT NULL,
    weight_kg     NUMERIC(5,1),
    body_fat_pct  NUMERIC(4,1),
    smm_kg        NUMERIC(5,1),
    visceral_fat  NUMERIC(4,1),
    created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT body_measurements_unique_per_day
        UNIQUE (user_id, measured_at)
);

-- For history queries ordered by date
CREATE INDEX body_measurements_user_date_idx
    ON public.body_measurements (user_id, measured_at DESC);

ALTER TABLE public.body_measurements ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own body measurements"
    ON public.body_measurements FOR SELECT TO authenticated
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own body measurements"
    ON public.body_measurements FOR INSERT TO authenticated
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own body measurements"
    ON public.body_measurements FOR UPDATE TO authenticated
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);


-- ────────────────────────────────────────────────────────────
-- RPC: save_onboarding_and_plan
--
-- Atomically saves onboarding answers + training plan in a
-- single transaction. Called client-side after auth completes
-- post-onboarding. Returns the new plan_id so the client can
-- store it without a follow-up SELECT.
--
-- Behavior on re-onboarding (user regenerates their plan):
--   - Profile row is updated in place (history of answers lost
--     by design — only current answers matter for plan gen).
--   - Old active plan is archived (is_active → false), not
--     deleted, so workout_sessions history is preserved.
--   - New plan is inserted as the single active plan.
--
-- Runs as SECURITY INVOKER so auth.uid() is the calling user
-- and RLS on both tables still applies. The client never passes
-- user_id; it is derived from the session inside the function.
-- ────────────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.save_onboarding_and_plan(
    p_age             INT,
    p_gender          TEXT,
    p_height_cm       NUMERIC,
    p_weight_kg       NUMERIC,
    p_level           TEXT,
    p_goal            TEXT,
    p_days_per_week   INT,
    p_session_minutes INT,
    p_equipment       TEXT,
    p_weak_areas      TEXT[],
    p_plan_data       JSONB
)
RETURNS UUID
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public
AS $$
DECLARE
    v_plan_id UUID;
BEGIN
    -- Upsert onboarding answers. Re-onboarding updates the profile in place.
    INSERT INTO public.user_training_profiles (
        user_id, age, gender, height_cm, weight_kg,
        level, goal, days_per_week, session_minutes,
        equipment, weak_areas
    )
    VALUES (
        auth.uid(), p_age, p_gender, p_height_cm, p_weight_kg,
        p_level, p_goal, p_days_per_week, p_session_minutes,
        p_equipment, p_weak_areas
    )
    ON CONFLICT (user_id) DO UPDATE SET
        age             = EXCLUDED.age,
        gender          = EXCLUDED.gender,
        height_cm       = EXCLUDED.height_cm,
        weight_kg       = EXCLUDED.weight_kg,
        level           = EXCLUDED.level,
        goal            = EXCLUDED.goal,
        days_per_week   = EXCLUDED.days_per_week,
        session_minutes = EXCLUDED.session_minutes,
        equipment       = EXCLUDED.equipment,
        weak_areas      = EXCLUDED.weak_areas,
        updated_at      = now();

    -- Archive any existing active plan. Workout history linked to it
    -- is preserved via FK; only the plan itself is deactivated.
    UPDATE public.training_plans
    SET is_active  = false,
        updated_at = now()
    WHERE user_id  = auth.uid()
      AND is_active = true;

    -- Insert the new active plan and capture its id.
    INSERT INTO public.training_plans (
        user_id, plan_data, plan_version, current_week, is_active, started_at
    )
    VALUES (
        auth.uid(), p_plan_data, 1, 1, true, now()
    )
    RETURNING id INTO v_plan_id;

    RETURN v_plan_id;
END;
$$;

GRANT EXECUTE ON FUNCTION public.save_onboarding_and_plan(
    INT, TEXT, NUMERIC, NUMERIC, TEXT, TEXT,
    INT, INT, TEXT, TEXT[], JSONB
) TO authenticated;
