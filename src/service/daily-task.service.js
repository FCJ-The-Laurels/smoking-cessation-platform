import { api } from './api-client';
import { BACKEND_API } from '../config/api.config';

/**
 * Daily Task Service
 *
 * Handles daily task operations:
 * - Get today's tasks for active program
 * - Get content module details (READ/WATCH/LISTEN)
 * - Mark task as completed
 * - Skip task
 *
 * API Documentation: API_PROCESS_DOCUMENTATION.md - Flow 4
 */

const dailyTaskService = {
  /**
   * Get today's tasks for a program
   *
   * GET /api/programs/{programId}/steps/today
   *
   * @param {string} programId - Program ID
   * @returns {Promise<Array>} List of today's tasks
   *
   * Backend returns: { id, programId, stepNo, plannedDay, status, note, scheduledAt, completedAt, moduleCode, moduleVersion }
   * Frontend expects: stepId (mapped from id)
   */
  async getTodayTasks(programId) {
    const response = await api.get(BACKEND_API.program.dailyTasks.today(programId));

    if (Array.isArray(response)) {
      return response.map((task) => {
        const isNested = task.step && typeof task.step === 'object';

        return {
          stepId: task.id,
          title: task.titleOverride || (isNested ? task.step?.title : task.title) || null,
          description: isNested ? task.step?.description : task.description || null,
          stepType: isNested ? task.step?.type : task.type || task.stepType || null,
          estimatedMinutes:
            (isNested ? task.step?.estimatedMinutes : task.estimatedMinutes) ??
            task.estimatedMinutes ??
            10, // default fallback
          contentModuleCode: isNested
            ? task.step?.contentModuleId
            : task.contentModuleCode || task.moduleCode || null,
          stepNo: task.stepNo,
          status: task.status,
          scheduledAt: task.scheduledAt,
          completedAt: task.completedAt,
          plannedDay: task.plannedDay,
          note: task.note,
          moduleCode: task.moduleCode || null,
          moduleVersion: task.moduleVersion || null,
          _original: task,
        };
      });
    }

    return response;
  },

  /**
   * Get content module by code
   *
   * GET /api/modules/by-code/{code}
   *
   * @param {string} code - Module code (e.g., "TASK_D1", "AUDIO_D1", "EDU_D1", "WARM_D1")
   * @returns {Promise<Object>} Content module details
   *
   * Response format (matches SQL content_modules table):
   * {
   *   id: "uuid",
   *   moduleCode: "TASK_D1",
   *   type: "TASK" | "AUDIO" | "EDU" | "WARM",
   *   lang: "vi",
   *   version: 1,
   *   payload: { quiz: { question: "..." } } | { watch: "..." } | { read: "..." } | { title: "..." },
   *   updatedAt: "2025-12-10T08:00:00Z"
   * }
   */
  async getContentModule(code) {
    const response = await api.get(BACKEND_API.program.dailyTasks.contentModule(code));
    return response;
  },

  /**
   * Mark task as completed
   *
   * PUT /api/programs/{programId}/steps/{stepId}/status
   * Body: { status: "COMPLETED", note?: "Optional note" }
   *
   * @param {string} programId - Program ID
   * @param {string} stepId - Step ID
   * @param {string} [note] - Optional note about completion
   * @returns {Promise<Object>} Updated step
   *
   * Side effects:
   * - May trigger badge checks (e.g., "Dedicated Week 1" after 7 days)
   * - Updates program progress
   */
  async completeTask(programId, stepId, note = null) {
    try {
      const body = { status: 'COMPLETED' };
      if (note) {
        body.note = note;
      }
      const response = await api.put(
        BACKEND_API.program.dailyTasks.updateStatus(programId, stepId),
        body
      );
      return response;
    } catch (error) {
      console.error('Error completing task:', error);
      throw error;
    }
  },

  /**
   * Skip a task
   *
   * POST /api/programs/{programId}/steps/{stepId}/skip
   *
   * @param {string} programId - Program ID
   * @param {string} stepId - Step ID
   * @returns {Promise<Object>} Updated step
   *
   * WARNING: Skipping tasks may affect badge eligibility
   */
  async skipTask(programId, stepId) {
    const response = await api.post(
      BACKEND_API.program.dailyTasks.skip(programId, stepId)
    );
    return response;
  },
};

export default dailyTaskService;
